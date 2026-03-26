from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.contrib.admin.views.decorators import staff_member_required
from .models import Complaint


# ================= HOME =================
def home(request):
    return render(request, 'main/index.html')


# ================= LOGIN =================


def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request, user)

            if user.is_staff:
                return redirect('main:a_dashboard')  # admin dashboard
            else:
                return redirect('main:user_dashboard')  # ✅ user dashboard

        else:
            messages.error(request, "Invalid username or password")
            return redirect('main:login')

    return render(request, 'main/login.html')

def register_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        password2 = request.POST.get('password2')

        if password != password2:
            messages.error(request, "Passwords do not match")
            return redirect('main:register')

        if User.objects.filter(username=username).exists():
            messages.error(request, "Username already taken")
            return redirect('main:register')

        User.objects.create_user(username=username, email=email, password=password)
        messages.success(request, "Registration successful! Please login.")
        return redirect('main:login')

    return render(request, 'main/register.html')


# ================= SUBMIT COMPLAINT =================
@login_required
def complaint_view(request):
    if request.method == 'POST':
        title = request.POST.get('title')
        description = request.POST.get('description')

        if not title or not description:
            messages.error(request, "Please fill out all fields.")
            return redirect('main:complaint')

        Complaint.objects.create(
            user=request.user,
            title=title,
            description=description
        )

        messages.success(request, "Complaint submitted successfully!")
        return redirect('main:complaint')

    return render(request, 'main/complaint.html')


# ================= ADMIN DASHBOARD =================

@staff_member_required
def a_dashboard(request):

    total_users = User.objects.count()
    total_complaints = Complaint.objects.count()

    pending_complaints = Complaint.objects.filter(status='Pending').count()
    resolved_complaints = Complaint.objects.filter(status='Approved').count()

    # If you don't have SOS model yet, keep it 0
    sos_count = 0  

    recent_complaints = Complaint.objects.all().order_by('-created_at')[:5]

    context = {
        'total_users': total_users,
        'total_complaints': total_complaints,
        'pending_complaints': pending_complaints,
        'resolved_complaints': resolved_complaints,
        'sos_count': sos_count,
        'recent_complaints': recent_complaints,
    }

    return render(request, 'main/a_dashboard.html', context)

# ================= VIEW ALL COMPLAINTS =================
@staff_member_required
def all_complaints(request):
    complaints = Complaint.objects.all().order_by('-created_at')
    return render(request, 'main/all_complaints.html', {'complaints': complaints})


# ================= OTHER PAGES =================
def about(request):
    return render(request, 'main/about.html')

def emergency(request):
    return render(request, 'main/emergency.html')

def safety(request):
    return render(request, 'main/safety.html')

@login_required
def user_dashboard(request):
    complaints = Complaint.objects.filter(user=request.user)
    return render(request, 'main/user_dashboard.html', {'complaints': complaints})


@login_required
def update_complaint_status(request, complaint_id):
    if not request.user.is_staff:
        return redirect('main:home')

    complaint = get_object_or_404(Complaint, id=complaint_id)

    if request.method == 'POST':
        new_status = request.POST.get('status')
        complaint.status = new_status
        complaint.save()
        return redirect('main:a_dashboard')

    return redirect('main:a_dashboard')

