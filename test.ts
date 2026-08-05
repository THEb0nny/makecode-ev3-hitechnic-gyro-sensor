pause(1000);
sensors.htGyro1.calibrate();

forever(function() {
    brick.clearScreen();
    brick.printValue("rate", sensors.htGyro1.rate(), 1, 1, PrintStyle.BlackOnWhite, FontSize.FontMedium);
    brick.printValue("angle", sensors.htGyro1.angle(), 3, 1, PrintStyle.BlackOnWhite, FontSize.FontMedium);
    pause(10);
});