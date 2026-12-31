from django.urls import path
from .views import CategoryListView, MenuItemDetailView, MenuItemListView

urlpatterns = [
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('menu/', MenuItemListView.as_view(), name='menu-list'),
    path('menu/<int:pk>/', MenuItemDetailView.as_view(), name='menu-detail'),
]