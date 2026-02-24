angular.module('myApp')
.controller('accountController', function($scope, $location, $http) {
    $scope.user = {
        egn: '0544022460',
        name: 'Иван Иванов',
        tel: '0888123456'
    };

    $scope.updateProfile = function() {
        alert('Информацията е обновена успешно!');
    };

    $scope.logout = function() {
        alert('Излизане успешно!');
        $location.path('/login');
    };

    $scope.navigateToAppointments = function() {
        $location.path('/view-appointments');
    };
});
