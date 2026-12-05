from flask import Blueprint, render_template, redirect, url_for, flash, request, send_file, current_app
from flask_login import login_required, current_user
from backend.src.extensions import db, mail
from flask_mail import Message
from backend.src.models.models import User, Election, Vote, Candidate, AIAlert
from backend.src.models.query import Query
from backend.src.utils.time_utils import convert_to_24hr, convert_to_12hr, get_date_string
from backend.src.services.email_notifications import notify_new_election
from backend.src.middleware.auth import admin_required
from datetime import datetime
import csv
import logging
import re
import uuid
from io import StringIO, BytesIO
import os
from werkzeug.utils import secure_filename

bp = Blueprint('admin', __name__, url_prefix='/admin')
logger = logging.getLogger(__name__)


def _allowed_photo(filename):
    if not filename or '.' not in filename:
        return False
    ext = filename.rsplit('.', 1)[1].lower()
    allowed = current_app.config.get('ALLOWED_EXTENSIONS', {'png', 'jpg', 'jpeg'})
    return ext in allowed


def _save_candidate_photo(file_storage):
    """Validate and save a candidate photo, returning its stored filename or None."""
    if not file_storage or not file_storage.filename:
        return None
    if not _allowed_photo(file_storage.filename):
        raise ValueError('Invalid photo format. Allowed formats: PNG, JPG, JPEG.')
    safe_name = secure_filename(file_storage.filename)
    unique_name = f"{uuid.uuid4().hex[:12]}_{safe_name}"
    upload_folder = os.path.join(current_app.config['UPLOAD_FOLDER'], 'candidates')
    os.makedirs(upload_folder, exist_ok=True)
    file_storage.save(os.path.join(upload_folder, unique_name))
    return unique_name



@bp.app_template_filter('format_time')
def format_time(datetime_obj):
    """Format time in 12-hour format"""
    return convert_to_12hr(datetime_obj) if datetime_obj else ''

@bp.context_processor
def utility_processor():
    return { 
        'now': datetime.now
    }

@bp.route('/')
@login_required
@admin_required
def dashboard():
    """Admin dashboard with statistics and recent activity"""
    try:
        cycle = request.args.get('cycle', 'all').strip().lower()
        if cycle not in {'all', 'active', 'upcoming', 'ended', 'inactive'}:
            cycle = 'all'

        # Get statistics with error handling
        stats = {
            'total_users': 0,
            'total_elections': 0,
            'active_elections': 0,
            'total_votes': 0
        }
        live_stats = {
            'votes': 0,
            'eligible_voters': 0
        }
        cycle_counts = {
            'all': 0,
            'active': 0,
            'upcoming': 0,
            'ended': 0,
            'inactive': 0,
        }
        now = datetime.now()
        
        try:
            stats['total_users'] = User.query.count()
            stats['total_elections'] = Election.query.count()
            stats['total_votes'] = Vote.query.count()
            
            # Get active elections (currently open and is_active)
            stats['active_elections'] = Election.query.filter(
                Election.is_active == True,
                Election.start_date <= now,
                Election.end_date > now
            ).count()

            live_election_ids = [
                e.id for e in Election.query.filter(
                    Election.is_active == True,
                    Election.start_date <= now,
                    Election.end_date > now
                ).all()
            ]
            live_stats['votes'] = (
                Vote.query.filter(Vote.election_id.in_(live_election_ids)).count()
                if live_election_ids else 0
            )
            live_stats['eligible_voters'] = User.query.filter_by(is_verified=True).count()

            cycle_counts['all'] = stats['total_elections']
            cycle_counts['active'] = stats['active_elections']
            cycle_counts['upcoming'] = Election.query.filter(
                Election.is_active == True,
                Election.start_date > now
            ).count()
            cycle_counts['ended'] = Election.query.filter(
                Election.is_active == True,
                Election.end_date <= now
            ).count()
            cycle_counts['inactive'] = Election.query.filter(
                Election.is_active == False
            ).count()
        except Exception as e:
            logger.error(f"Error fetching dashboard statistics: {str(e)}")
        
        # Get recent data
        recent_data = {
            'elections': [],
            'users': []
        }
        
        try:
            query = Election.query
            if cycle == 'active':
                query = query.filter(
                    Election.is_active == True,
                    Election.start_date <= now,
                    Election.end_date > now
                )
            elif cycle == 'upcoming':
                query = query.filter(
                    Election.is_active == True,
                    Election.start_date > now
                )
            elif cycle == 'ended':
                query = query.filter(
                    Election.is_active == True,
                    Election.end_date <= now
                )
            elif cycle == 'inactive':
                query = query.filter(Election.is_active == False)

            recent_data['elections'] = query\
                .order_by(Election.created_at.desc())\
                .limit(5)\
                .all()
            # Attach results for the most recent election (active or ended) for dashboard chart
            if recent_data['elections']:
                latest = recent_data['elections'][0]
                candidates = Candidate.query.filter_by(election_id=latest.id).all()
                total_votes = Vote.query.filter_by(election_id=latest.id).count()
                results = []
                for candidate in candidates:
                    vote_count = Vote.query.filter_by(election_id=latest.id, candidate_id=candidate.id).count()
                    results.append({
                        'candidate': {'name': candidate.name},
                        'votes': vote_count,
                        'percentage': round((vote_count / total_votes * 100) if total_votes > 0 else 0, 2)
                    })
                results.sort(key=lambda x: x['votes'], reverse=True)
                latest.results = results
            # For all other elections, set results to []
            for election in recent_data['elections'][1:]:
                election.results = []
        except Exception as e:
            logger.error(f"Error fetching recent elections: {str(e)}")
        
        try:
            recent_data['users'] = User.query\
                .filter(User.is_admin == False)\
                .order_by(User.created_at.desc())\
                .limit(5)\
                .all()
        except Exception as e:
            logger.error(f"Error fetching recent users: {str(e)}")
        
        pending_alerts_count = AIAlert.query.filter_by(status='PENDING_REVIEW').count()
        
        return render_template(
            'admin/dashboard.html',
            stats=stats,
            live_stats=live_stats,
            cycle_counts=cycle_counts,
            selected_cycle=cycle,
            recent_elections=recent_data['elections'],
            recent_users=recent_data['users'],
            pending_ai_alerts=pending_alerts_count
        )
        
    except Exception as e:
        logger.error(f"Error in admin dashboard: {str(e)}")
        flash("An error occurred while loading the dashboard. Please try again.", "error")
        return render_template(
            'admin/dashboard.html',
            stats={'total_users': 0, 'total_elections': 0, 'active_elections': 0, 'total_votes': 0},
            live_stats={'votes': 0, 'eligible_voters': 0},
            cycle_counts={'all': 0, 'active': 0, 'upcoming': 0, 'ended': 0, 'inactive': 0},
            selected_cycle='all',
            recent_elections=[],
            recent_users=[]
        )

@bp.route('/elections/new', methods=['GET', 'POST'])
@login_required
@admin_required
def new_election():
    if request.method == 'POST':
        try:
            title = request.form['title']
            description = request.form['description']
            
            # Get date and time components
            start_date = request.form['start_date_date']
            start_time = request.form['start_date_time']
            end_date = request.form['end_date_date']
            end_time = request.form['end_date_time']
            
            # Create datetime strings
            start_datetime_str = f"{start_date} {convert_to_24hr(start_time)}"
            end_datetime_str = f"{end_date} {convert_to_24hr(end_time)}"
            
            # Parse datetime strings
            start_datetime = datetime.strptime(start_datetime_str, '%Y-%m-%d %H:%M')
            end_datetime = datetime.strptime(end_datetime_str, '%Y-%m-%d %H:%M')
            
            # Create election object
            election = Election(
                title=title,
                description=description,
                start_date=start_datetime,
                end_date=end_datetime,
                is_active=True
            )
            
            try:
                # Validate dates
                election.validate_dates()
            except ValueError as e:
                flash(str(e), 'error')
                return redirect(url_for('admin.new_election'))
            
            db.session.add(election)
            db.session.commit()
            
            flash(f'Election "{title}" created successfully. Duration: {election.formatted_duration}', 'success')

            # Broadcast announcement email & in-app notifications to all verified voters
            try:
                notify_result = notify_new_election(election)
                if notify_result.get('failed'):
                    flash(
                        f"Email delivery failed for {notify_result['failed']} recipient(s): {notify_result.get('error') or 'Check mail configuration.'}",
                        'warning',
                    )
                elif notify_result.get('sent'):
                    flash(f"Announcement email sent to {notify_result['sent']} recipient(s).", 'success')
            except Exception as e:
                logger.error(f"Error triggering election notifications: {str(e)}")

            return redirect(url_for('admin.dashboard'))
            
        except Exception as e:
            logger.error(f"Error creating election: {str(e)}")
            flash('An error occurred while creating the election. Please try again.', 'error')
            return redirect(url_for('admin.new_election'))
    
    return render_template('admin/new_election.html')

@bp.route('/elections')
@login_required
@admin_required
def manage_elections():
    elections = Election.query.order_by(Election.created_at.desc()).all()
    for election in elections:
        election.candidate_count = len(election.candidates)
        election.vote_count = len(election.votes)
    return render_template('admin/manage_elections.html', elections=elections)

@bp.route('/election/<int:id>/edit', methods=['GET', 'POST'])
@login_required
@admin_required
def edit_election(id):
    try:
        election = db.get_or_404(Election, id)
        
        if request.method == 'POST':
            try:
                # Get basic info
                election.title = request.form['title']
                election.description = request.form['description']
                
                # Get date and time components
                start_date = request.form['start_date_date']
                start_time = request.form['start_date_time']
                end_date = request.form['end_date_date']
                end_time = request.form['end_date_time']
                
                # Convert time to 24-hour format and create datetime objects
                start_datetime_str = f"{start_date} {convert_to_24hr(start_time)}"
                end_datetime_str = f"{end_date} {convert_to_24hr(end_time)}"
                
                # Parse datetime strings
                start_datetime = datetime.strptime(start_datetime_str, '%Y-%m-%d %H:%M')
                end_datetime = datetime.strptime(end_datetime_str, '%Y-%m-%d %H:%M')
                
                if end_datetime <= start_datetime:
                    flash('End date must be after start date', 'error')
                    return redirect(url_for('admin.edit_election', id=id))
                
                # Update election dates
                election.start_date = start_datetime
                election.end_date = end_datetime
                election.is_active = 'is_active' in request.form
                
                db.session.commit()
                flash('Election updated successfully', 'success')
                return redirect(url_for('admin.manage_elections'))
                
            except ValueError as e:
                logger.error(f"Invalid date/time format in edit election: {str(e)}")
                flash('Invalid date or time format. Please check your input.', 'error')
                return redirect(url_for('admin.edit_election', id=id))
            except Exception as e:
                logger.error(f"Error updating election: {str(e)}")
                flash('An error occurred while updating the election.', 'error')
                return redirect(url_for('admin.edit_election', id=id))
        
        # For GET request, prepare form data
        return render_template('admin/edit_election.html', 
                             election=election,
                             start_date=get_date_string(election.start_date),
                             start_time=election.start_date.strftime('%H:%M'),
                             end_date=get_date_string(election.end_date),
                             end_time=election.end_date.strftime('%H:%M'))
                             
    except Exception as e:
        logger.error(f"Error in edit election page: {str(e)}")
        flash('An error occurred while loading the election data.', 'error')
        return redirect(url_for('admin.manage_elections'))

@bp.route('/candidates/new/<int:election_id>', methods=['GET', 'POST'])
@login_required
@admin_required
def new_candidate(election_id):
    election = db.get_or_404(Election, election_id)
    
    if request.method == 'POST':
        name = request.form['name']
        party = request.form['party']
        bio = request.form['bio']
        try:
            photo_filename = _save_candidate_photo(request.files.get('photo'))
        except ValueError as exc:
            flash(str(exc), 'error')
            return redirect(url_for('admin.new_candidate', election_id=election_id))
        
        candidate = Candidate(
            name=name,
            party=party,
            bio=bio,
            election_id=election_id,
            photo=photo_filename
        )
        db.session.add(candidate)
        db.session.commit()
        
        flash('Candidate added successfully', 'success')
        return redirect(url_for('admin.manage_candidates', election_id=election_id))
    
    return render_template('admin/new_candidate.html', election=election)

@bp.route('/election/<int:election_id>/candidates')
@login_required
@admin_required
def manage_candidates(election_id):
    election = db.get_or_404(Election, election_id)
    candidates = Candidate.query.filter_by(election_id=election_id).all()
    return render_template('admin/manage_candidates.html', election=election, candidates=candidates)

@bp.route('/users')
@login_required
@admin_required
def manage_users():
    users = User.query.order_by(User.created_at.desc()).all()
    return render_template('admin/manage_users.html', users=users)

@bp.route('/user/<int:id>/toggle-admin', methods=['POST'])
@login_required
@admin_required
def toggle_admin(id):
    user = db.get_or_404(User, id)
    
    if user == current_user:
        flash('You cannot modify your own admin status', 'error')
        return redirect(url_for('admin.manage_users'))

    user.is_admin = not user.is_admin
    db.session.commit()
    
    flash(f'Admin status updated for {user.email}', 'success')
    return redirect(url_for('admin.manage_users'))


@bp.route('/user/<int:id>/verify', methods=['POST'])
@login_required
@admin_required
def verify_user(id):
    user = db.get_or_404(User, id)
    if not user.is_verified:
        user.is_verified = True
        db.session.commit()
        flash(f"{user.first_name} {user.last_name} has been verified.", "success")
    else:
        flash(f"{user.first_name} {user.last_name} is already verified.", "info")
    return redirect(url_for('admin.manage_users'))


@bp.route('/user/<int:id>/unverify', methods=['POST'])
@login_required
@admin_required
def unverify_user(id):
    user = db.get_or_404(User, id)
    if user == current_user:
        flash('You cannot unverify your own account.', 'error')
        return redirect(url_for('admin.manage_users'))
    if user.is_verified:
        user.is_verified = False
        db.session.commit()
        flash(f"{user.first_name} {user.last_name} has been unverified.", "success")
    else:
        flash(f"{user.first_name} {user.last_name} is already unverified.", "info")
    return redirect(url_for('admin.manage_users'))

@bp.route('/candidate/<int:id>/verify', methods=['POST'])
@login_required
@admin_required
def verify_candidate(id):
    candidate = db.get_or_404(Candidate, id)
    candidate.verified = True
    db.session.commit()
    flash(f"Candidate {candidate.name} has been verified.", "success")
    return redirect(url_for('admin.manage_candidates', election_id=candidate.election_id))

@bp.route('/election/<int:id>/results')
@login_required
@admin_required
def view_results(id):
    try:
        election = db.get_or_404(Election, id)
        # Allow admins to view results for both active and ended elections
        candidates = Candidate.query.filter_by(election_id=id).all()
        total_votes = Vote.query.filter_by(election_id=id).count()
        results = []
        for candidate in candidates:
            vote_count = Vote.query.filter_by(election_id=id, candidate_id=candidate.id).count()
            results.append({
                'candidate': candidate,
                'votes': vote_count,
                'percentage': round((vote_count / total_votes * 100) if total_votes > 0 else 0, 2)
            })
        results.sort(key=lambda x: x['votes'], reverse=True)
        return render_template('admin/view_results.html',
                             election=election,
                             results=results,
                             total_votes=total_votes)
    except Exception as e:
        logger.error(f"Error viewing results for election {id}: {str(e)}")
        flash('An error occurred while loading the results', 'error')
        return redirect(url_for('admin.dashboard'))

@bp.route('/election/<int:id>/download-results/<format>')
@login_required
@admin_required
def download_results(id, format='csv'):
    try:
        if format not in ['csv', 'pdf', 'excel']:
            flash('Unsupported download format', 'error')
            return redirect(url_for('admin.view_results', id=id))
            
        if format != 'csv':
            flash(f'{format.upper()} format is not yet supported', 'warning')
            return redirect(url_for('admin.view_results', id=id))
            
        election = db.get_or_404(Election, id)
        candidates = Candidate.query.filter_by(election_id=id).all()
        
        # Create CSV
        si = StringIO()
        writer = csv.writer(si)
        
        # Write headers
        now = datetime.now()
        writer.writerow(['Election Results:', election.title])
        writer.writerow(['Generated on:', now.strftime('%Y-%m-%d %H:%M:%S')])
        writer.writerow([])
        writer.writerow(['Candidate', 'Party', 'Votes', 'Percentage'])
        
        total_votes = Vote.query.filter_by(election_id=id).count()
        
        # Write results
        for candidate in candidates:
            vote_count = Vote.query.filter_by(election_id=id, candidate_id=candidate.id).count()
            percentage = round((vote_count / total_votes * 100) if total_votes > 0 else 0, 2)
            writer.writerow([
                candidate.name,
                candidate.party,
                vote_count,
                f'{percentage}%'
            ])
            
        writer.writerow([])
        writer.writerow(['Total Votes:', total_votes])
        
        # Create response
        output = si.getvalue()
        si.close()
        
        bio = BytesIO()
        bio.write(output.encode('utf-8'))
        bio.seek(0)
        
        safe_title = re.sub(r'[^A-Za-z0-9_-]+', '_', election.title).strip('_') or 'election'
        filename = f'election_results_{safe_title}_{now.strftime("%Y%m%d")}.csv'
        return send_file(
            bio,
            mimetype='text/csv',
            as_attachment=True,
            download_name=filename
        )
        
    except Exception as e:
        logger.error(f"Error downloading results for election {id}: {str(e)}")
        flash('An error occurred while generating the download', 'error')
        return redirect(url_for('admin.view_results', id=id))

@bp.route('/candidate/<int:candidate_id>/update_photo', methods=['POST'])
@login_required
@admin_required
def update_candidate_photo(candidate_id):
    candidate = db.get_or_404(Candidate, candidate_id)
    file = request.files.get('photo')
    if not file or file.filename == '':
        flash('No selected file.', 'danger')
        return redirect(url_for('admin.manage_candidates', election_id=candidate.election_id))
    try:
        filename = _save_candidate_photo(file)
        candidate.photo = filename
        db.session.commit()
        flash('Candidate photo updated successfully.', 'success')
    except ValueError as exc:
        flash(str(exc), 'danger')
    return redirect(url_for('admin.manage_candidates', election_id=candidate.election_id))

@bp.route('/queries')
@login_required
@admin_required
def view_queries():
    queries = Query.query.order_by(Query.created_at.desc()).all()
    return render_template('admin/queries.html', queries=queries)

@bp.route('/query/<int:query_id>/respond', methods=['POST'])
@login_required
@admin_required
def respond_query(query_id):
    response = request.form.get('response')
    query = db.get_or_404(Query, query_id)
    query.response = response
    query.responded_at = datetime.now()
    db.session.commit()
    flash('Response sent to user.', 'success')
    return redirect(url_for('admin.view_queries'))

# Remove/Unregister User Route (must be after bp and admin_required are defined)
@bp.route('/user/<int:id>/remove', methods=['POST'])
@login_required
@admin_required
def remove_user(id):
    from backend.src.models.notification import Notification

    user = db.get_or_404(User, id)
    if user == current_user:
        flash('You cannot remove your own account.', 'danger')
        return redirect(url_for('admin.manage_users'))

    try:
        Notification.query.filter_by(user_id=user.id).delete(synchronize_session=False)
        Query.query.filter_by(user_id=user.id).delete(synchronize_session=False)
        Vote.query.filter_by(user_id=user.id).delete(synchronize_session=False)
        db.session.delete(user)
        db.session.commit()
        flash(f'User {user.email} has been deleted.', 'success')
    except Exception as e:
        db.session.rollback()
        logger.error(f"Error removing user {user.email}: {str(e)}")
        flash('An error occurred while deleting the user.', 'danger')
    return redirect(url_for('admin.manage_users'))

# Cryptographic Audit Ledger & Traceability Routes (Module 10)
@bp.route('/audit')
@login_required
@admin_required
def audit_ledger():
    """Audit & Traceability Ledger Portal (Module 10)"""
    from backend.src.models.models import AuditLog
    from backend.src.utils.audit import verify_audit_chain
    from flask import jsonify

    chain_status = verify_audit_chain()
    logs = AuditLog.query.order_by(AuditLog.id.desc()).limit(150).all()

    return render_template(
        'admin/audit_ledger.html',
        logs=logs,
        chain_status=chain_status
    )

@bp.route('/audit/verify', methods=['POST'])
@login_required
@admin_required
def verify_audit():
    """Verify cryptographic hash-chain across all stored audit entries."""
    from backend.src.utils.audit import verify_audit_chain
    from flask import jsonify
    result = verify_audit_chain()
    return jsonify(result)
