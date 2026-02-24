app.controller('newAppointmentPregnantController', ['$scope', '$http', function($scope, $http) {
    $scope.visitType = 'true';
    $scope.symptoms = {
        fever: false,
        bleeding: false,
        abdominalPain: false,
        reducedMovement: false,
        shortnessOfBreath: false,
        burningUrination: false,
        cramps: false,
        diarrheaConstipation: false,
        dizziness: false,
        vaginalDischarge: false,
        severeItching: false,
        severeNausea: false
    };

    $scope.submitForm = function() {
        if ($scope.visitType === 'true') {
            $scope.symptoms = {
                fever: false,
                bleeding: false,
                abdominalPain: false,
                reducedMovement: false,
                shortnessOfBreath: false,
                burningUrination: false,
                cramps: false,
                diarrheaConstipation: false,
                dizziness: false,
                vaginalDischarge: false,
                severeItching: false,
                severeNausea: false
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

