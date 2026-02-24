(function() {
    'use strict';

    angular.module('myApp').controller('ViewAppointmentsController', ['$scope', '$location', 'AppointmentsService', function($scope, $location, AppointmentsService) {
        $scope.hasAppointment = false;
        $scope.dates = [];

        const userName = 'user'; 

        AppointmentsService.getPatientAppointments(userName).then(function(response) {
            $scope.dates = response.data;
            $scope.hasAppointment = $scope.dates.length > 0;
        });

        $scope.navigateToNewAppointment = function() {
            $location.path('/appointment/new-appointment');
        };
    }]);
})();

