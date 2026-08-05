enum HTGyroSensorMode {
    Rate = 0,
    Angle = 1
}

namespace sensors {

    const HTGYRO_SCALE = 3.260;

    export class HiTechnicGyroSensor extends internal.AnalogSensor {

        // https://manualzz.com/doc/11130683/hitechnic-nxt-gyro-sensor-user-manual?utm_source=chatgpt.com&p=3
        // https://raw.githubusercontent.com/botbench/robotcdriversuite/refs/heads/master/include/hitechnic-gyro.h
        
        private _mode: HTGyroSensorMode; // Current software sensor mode
        private _offset: number; // The sensor zero offset determined during calibration
        private _angle: control.EulerIntegrator; // Integrated rotation angle

        constructor(port: number) {
            super(port);
            this._offset = 0;
            this._angle = new control.EulerIntegrator();
            this.setMode(HTGyroSensorMode.Rate);
        }

        _query() {
            const rate = (this.readRaw() - this._offset) / HTGYRO_SCALE;
            this._angle.integrate(rate);
            switch (this._mode) {
                case HTGyroSensorMode.Angle:
                    return [this._angle.value];
                case HTGyroSensorMode.Rate:
                default:
                    return [rate];
            }
        }

        _info() {
            let r = `${this._query()[0]}`;
            switch (this._mode) {
                case HTGyroSensorMode.Rate:
                    r += "r";
                    break;
                case HTGyroSensorMode.Angle:
                    r += "a";
                    break;
            }
            if (this._offset != 0) {
                r += `-${this._offset | 0}`;
            }
            return [r];
        }

        _update(prev: number, curr: number) {
            return curr;
        }

        _deviceType() {
            return DAL.DEVICE_TYPE_NXT_SOUND; // DAL.DEVICE_TYPE_UNKNOWN
        }

        setMode(mode: HTGyroSensorMode) {
            if (this._mode == mode) return;
            this._mode = mode;
        }
        
        // Gets the raw ADC value
        private readRaw() {
            return this._readPin1();
        }

        calibrate() {
            let sum = 0;
            for (let i = 0; i < 50; i++) {
                sum += this.readRaw();
                pause(5);
            }
            this._offset = sum / 50;
            this._angle.reset();
        }

        reset() {
            this._angle.reset();
        }

        // Gets the angular rate
        rate() {
            this.setMode(HTGyroSensorMode.Rate);
            this.poke();
            return this._query()[0];
        }

        // Gets the integrated angle
        angle() {
            this.setMode(HTGyroSensorMode.Angle);
            this.poke();
            return this._query()[0];
        }

    }

    //% whenUsed block="1" weight=95 fixedInstance jres=icons.port1
    export const htGyro1 = new HiTechnicGyroSensor(1);

    //% whenUsed block="2" weight=90 fixedInstance jres=icons.port2
    export const htGyro2 = new HiTechnicGyroSensor(2);

    //% whenUsed block="3" weight=90 fixedInstance jres=icons.port3
    export const htGyro3 = new HiTechnicGyroSensor(3);

    //% whenUsed block="4" weight=90 fixedInstance jres=icons.port4
    export const htGyro4 = new HiTechnicGyroSensor(4);

}