app.controller('newAppointmentNonPregnantController', ['$scope', '$http', function($scope, $http) {
    $scope.visitType = 'true'; // Задайте по подразбиране профилактичен преглед
    $scope.symptoms = {
        heavyBleeding: false,
        breastPain: false,
        irregularMenstruation: false,
        burningUrination: false,
        dizziness: false,
        vaginalDischarge: false,
        severeItching: false
    };

    $scope.submitForm = function() {
        if ($scope.visitType === 'true') {
            $scope.symptoms = {
                heavyBleeding: false,
                breastPain: false,
                irregularMenstruation: false,
                burningUrination: false,
                dizziness: false,
                vaginalDischarge: false,
                severeItching: false
            };
        }

        const appointmentData = {
            visitType: $scope.visitType,
            symptoms: $scope.symptoms
        };

        $http.post('/api/appointments', appointmentData)
            .then(function(response) {
                console.log('Appointment saved successfully', response.data);
            })
            .catch(function(error) {
                console.error('Error saving appointment', error);
            });
    };
}]);

