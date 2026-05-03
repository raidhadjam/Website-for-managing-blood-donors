from rest_framework import viewsets, status, generics
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.db.models import Count
from .models import Donor
from .serializers import DonorSerializer

class DonorViewSet(viewsets.ModelViewSet):
    queryset = Donor.objects.all().order_by('-created_at')
    serializer_class = DonorSerializer
    permission_classes = [AllowAny]  # Permet l'ajout sans authentification pour tester
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        stats = Donor.objects.values('blood_type').annotate(count=Count('id'))
        return Response(stats)
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', '')
        donors = Donor.objects.filter(nom__icontains=query) | Donor.objects.filter(email__icontains=query)
        serializer = self.get_serializer(donors, many=True)
        return Response(serializer.data)

class LoginView(generics.GenericAPIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        
        if user:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'user': {'id': user.id, 'username': user.username, 'email': user.email}
            })
        return Response({'error': 'Identifiants invalides'}, status=400)

class LogoutView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        request.user.auth_token.delete()
        return Response({'message': 'Déconnecté'})