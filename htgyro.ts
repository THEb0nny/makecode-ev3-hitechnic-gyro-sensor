enum HTGyroSensorMode {
    Rate = 0,
    Angle = 1
}

namespace sensors {

    export class HiTechnicGyroSensor extends internal.AnalogSensor {

        // https://manualzz.com/doc/11130683/hitechnic-nxt-gyro-sensor-user-manual?utm_source=chatgpt.com&p=3
        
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
            const rate = this.rate();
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
            return [this._query()[0].toString()];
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
            this._offset = this.readRaw();
            this._angle.reset();
        }

        reset() {
            this._angle.reset();
        }

        // Gets the angular rate
        rate() {
            this.setMode(HTGyroSensorMode.Rate);
            return this.readRaw() - this._offset;
        }

        // Gets the integrated angle
        angle() {
            this.setMode(HTGyroSensorMode.Angle);
            return this._angle.value;
        }

    }

}