namespace sensors {

    export class HiTechnicGyroSensor extends internal.AnalogSensor {

        // https://manualzz.com/doc/11130683/hitechnic-nxt-gyro-sensor-user-manual?utm_source=chatgpt.com&p=3

        constructor(port: number) {
            super(port);
        }

        _query() {
            return [0];
        }

        _info() {
            return [this._query()[0].toString()];
        }

        _update(prev: number, curr: number) {
            return this.readValue();
        }

        _deviceType() {
            return DAL.DEVICE_TYPE_UNKNOWN;
        }

        setMode(m: number) {
            this._setMode(m);
        }

        /**
         * Gets the raw value.
         */
        //%
        private readValue() {
            return this._readPin1();
        }

    }

}