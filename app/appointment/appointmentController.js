(function() {
    'use strict';

    angular.module('myApp').controller('AppointmentController', ['$scope', '$location', function($scope, $location) {
        $scope.pregnant = false;

        $scope.continueAppointment = function() {
            if ($scope.pregnant) {
                $location.path('/appointment/new-appointment/pregnant');
            } else {
                $location.path('/appointment/new-appointment/non-pregnant');
            }
        };
    }]);
})();
