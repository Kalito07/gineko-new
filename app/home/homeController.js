(function() {
    'use strict';

    angular.module('myApp')
    .controller('HomeController', ['$scope', function($scope) {
        $scope.welcomeMessage = "Добре дошли в Gineko!";
        $scope.tagline = "Вашият доверен партньор за гинекологични прегледи";

        $scope.features = [
            {
                title: "Интуитивен и удобен интерфейс",
                description: "Нашето приложение предлага прост и лесен за използване интерфейс, който ви позволява бързо и лесно да запазвате часове за преглед."
            },
            {
                title: "Персонализирано обслужване",
                description: "Софтуерът анализира въведената от вас информация, за да определи най-подходящия за вас час за преглед, при необходимост с приоритет."
            },
            {
                title: "Сигурност и надеждност",
                description: "Гарантираме защита на вашите данни и надеждност на системата чрез съвременни технологии и стандарти за сигурност."
            }
        ];

        $scope.redirectToLogin = function() {
            window.location.href = '#/login';
        };

        $scope.redirectToRegister = function() {
            window.location.href = '#/register';
        };
    }]);
})();

