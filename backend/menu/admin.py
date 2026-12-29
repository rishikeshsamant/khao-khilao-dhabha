from django.contrib import admin
from .models import Category, MenuItem

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('display_order', 'name', 'slug')
    list_display_links = ('name',)
    list_editable = ('display_order',)
    prepopulated_fields = {'slug': ('name',)}
    ordering = ('display_order', 'name')

@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'category',
        'price',
        'rating',
        'is_bestseller',
        'is_veg',
        'is_available',
    )
    list_filter = ('category', 'is_bestseller', 'is_veg', 'is_available')
    search_fields = ('name', 'description')
    list_editable = ('price', 'is_bestseller', 'is_available')
