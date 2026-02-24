var app = angular.module('myApp', ['ngRoute']);

app.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/home', {
            templateUrl: 'home/home.html',
            controller: 'homeController'
        })
        .when('/login', {
            templateUrl: 'login/login.html',
            controller: 'loginController'
        })
        .when('/register', {
            templateUrl: 'register/register.html',
            controller: 'registerController'
        })
        .when('/appointment', {
            templateUrl: 'appointment/appointment.html',
            controller: 'appointmentController'
        })
        .when('/appointment/new-appointment/non-pregnant', {
            templateUrl: 'appointment/new-appointment-non-pregnant.html',
            controller: 'newAppointmentNonPregnantController'
        })
        .when('/appointment/new-appointment/pregnant', {
            templateUrl: 'appointment/new-appointment-pregnant.html',
            controller: 'newAppointmentPregnantController'
        })
        .when('/view-appointments', {
            templateUrl: 'view-appointments/view-appointments.html',
            controller: 'viewAppointmentsController'
        })
        .when('/account', {
            templateUrl: 'account/account.html',
            controller: 'accountController'
        })
        .otherwise({
            redirectTo: '/home'
        });
}]);
