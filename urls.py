# main/urls.py
from django.urls import path
from . import views

app_name = 'main'

urlpatterns = [
    path('', views.home, name='home'),  # <-- empty string '' = root URL
    path('about/', views.about, name='about'),
    path('emergency/', views.emergency, name='emergency'),
    path('safety/', views.safety, name='safety'),
    path('complaint/', views.complaint_view, name='complaint'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('a_dashboard/', views.a_dashboard, name='a_dashboard'),
    path('all_complaints/', views.all_complaints, name='all_complaints'),
    path('dashboard/', views.user_dashboard, name='user_dashboard'),    
    path('update_status/<int:complaint_id>/', views.update_complaint_status, name='update_status'),
   ]
