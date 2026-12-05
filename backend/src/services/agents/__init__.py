"""
Agentic AI System for Smart-Elect
Modules per project synopsis:
- Orchestrator (Module 5)
- Election Monitoring Agent (Module 6)
- Administrative Assistance Agent (Module 7)
- Integrity & Anomaly Analysis Agent (Module 8)
- Result & Reporting Agent (Module 9)
"""

from backend.src.services.agents.orchestrator import AgentOrchestrator
from backend.src.services.agents.monitoring_agent import ElectionMonitoringAgent
from backend.src.services.agents.anomaly_agent import IntegrityAnomalyAgent
from backend.src.services.agents.assistance_agent import AdministrativeAssistanceAgent
from backend.src.services.agents.reporting_agent import ResultReportingAgent

orchestrator = AgentOrchestrator()

__all__ = [
    'orchestrator',
    'AgentOrchestrator',
    'ElectionMonitoringAgent',
    'IntegrityAnomalyAgent',
    'AdministrativeAssistanceAgent',
    'ResultReportingAgent'
]
