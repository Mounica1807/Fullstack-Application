from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
import json
from.models import RegisterForm ,FileUpload
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def registerdata(request):
    if request.method == 'POST':
        data=json.loads(request.body.decode('utf-8'))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        registernumber=data.get("registernumber")
        phonenumber=data.get("phonenumber")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registernumber=registernumber,
            phonenumber=phonenumber
        )
        return JsonResponse({"Message":"Data registered successfully"})
    return JsonResponse({"Error":"Only POST method is allowed"})

@csrf_exempt
def login(request):
    if request.method == "POST":
        data = json.loads(request.body.decode('utf-8'))
        email = data.get("email")
        password = data.get("password")
        user = RegisterForm.objects.filter(
            email=email, 
            password=password
        )
        if user:
            return JsonResponse({"Message": "Login successful"})
        else:
            return JsonResponse({"Error": "Invalid email or password"})
    return JsonResponse({"Error": "Only POST method is allowed"})

@csrf_exempt
def File(request):
    if request.method == "POST":
        email = request.POST.get("email")
        queries = request.POST.get("queries")
        documentation = request.FILES.get("documentation")
        images = request.FILES.get("images")
        medialink = request.POST.get("medialink")
        FileUpload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            images=images,
            medialink=medialink
        )
        return JsonResponse({"Message": "File uploaded successfully"})
    return JsonResponse({"Error": "Only POST method is allowed"})
@csrf_exempt
def Getalldata(request):
    if request.method=="GET":
        users = RegisterForm.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirmpassword":user.confirmpassword,
                "registernumber":user.registernumber,
                "phonenumber":user.phonenumber
            })
        print(users)
        return JsonResponse({"data":data})
    return JsonResponse({"error":"Only GET method is allowed"})

@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data = json.loads(request.body.decode('utf-8'))
        email = data.get("email")
        users= RegisterForm.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"Message":"User Removed successfully"})
        else:
            return JsonResponse({"Error":"User not found"})
    return JsonResponse({"Error":"Only DELETE method is allowed"})

@csrf_exempt
def updatedata(request):
    if request.method=="PUT":
        data = json.loads(request.body.decode('utf-8'))
        email = data.get("email")
        RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        registernumber=data.get("registernumber"),
        phonenumber=data.get("phonenumber")
        )
        return JsonResponse({"Message":"User Updated successfully"})
    return JsonResponse({"Error":"Only PUT method is allowed"})