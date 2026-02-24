(function() {
    'use strict';

    angular.module('myApp')
    .controller('LoginController', ['$scope', '$http', '$location', function($scope, $http, $location) {
        $scope.login = function() {
            const formData = {
                egn: $scope.egn,
                password: $scope.password
            };

            $http.post('/login', formData).then(function(response) {
                if (response.status === 200) {
                    if ($scope.egn === '0544022460' || $scope.egn === '9564857562') {
                        $location.path('/account');
                    } else {
                        alert('Невалиден ЕГН или парола. Моля, опитайте отново.');
                    }
                }
            }, function() {
                alert('Невалиден ЕГН или парола. Моля, опитайте отново.');
            });
        };
    }]);
})();

