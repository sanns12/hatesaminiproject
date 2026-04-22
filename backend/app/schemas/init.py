# This file makes the schemas directory a Python package
from .admin_schemas import (
    StudentBase, StudentCreate, StudentUpdate, StudentResponse,
    AdminLogin, AdminResponse, DashboardStats, SkillAnalytics,
    PlacementStats, BulkImportResponse
)

__all__ = [
    'StudentBase', 'StudentCreate', 'StudentUpdate', 'StudentResponse',
    'AdminLogin', 'AdminResponse', 'DashboardStats', 'SkillAnalytics',
    'PlacementStats', 'BulkImportResponse'
]