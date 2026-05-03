from django.contrib import admin
from .models import Donor

@admin.register(Donor)
class DonorAdmin(admin.ModelAdmin):
    list_display = ('nom', 'email', 'blood_type', 'phone', 'ville', 'created_at')
    search_fields = ('nom', 'email')
    list_filter = ('blood_type',)