import wrjmodel from '/@/assets/model/wrj.glb'
class DrawTransformCurve {
    constructor() {
        //设置唯一id 备用
        this._poly = {};
        this._positionsd = {};
        this._polyLine = {};
        this._entitys = {};
    }
    // 添加模型
    addEntity(params) {
        var entiti = window.viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(params.position.lon, params.position.lat, params.position.het),
            orientation: Cesium.Transforms.headingPitchRollQuaternion(Cesium.Cartesian3.fromDegrees(params.position.lon, params.position.lat, params.position.het),
                new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(params.rotates && params.rotates.heading || 0), Cesium.Math.toRadians(params.rotates && params.rotates.pitch || 0), Cesium.Math.toRadians(params.rotates && params.rotates.roll || 0))),
            model: {
                uri: params.url || wrjmodel,
                minimumPixelSize: params.minSize || 128,//最小的模型像素
                maximumScale: params.MaxSize || 10000,//最大的模型像素
            }
        })
        this._entitys[params.id] = entiti;
    }
    // 绘制移动线
    addtransPolyLine(params) {
        var _this = this
        var viewer = window.viewer
        var PolyLinePrimitive = (function () {
            function _(positions) {
                this.options = {
                    polyline: {
                        show: true,
                        positions: [],
                        material: params.color ? Cesium.Color.fromCssColorString(params.color) : Cesium.Color.RED,
                        width: params.width || 5
                    }
                };
                this.positions = positions;
                this._init();
            }

            _.prototype._init = function () {
                var _self = this;
                var _update = function () {
                    return _self.positions;
                };
                //实时更新polyline.positions
                this.options.polyline.positions = new Cesium.CallbackProperty(_update, false);
                var pLine = viewer.entities.add(this.options);
                _this._polyLine[params.id] = pLine;
            };
            return _;
        })();
        var fromDegposition = Cesium.Cartesian3.fromDegrees(params.position.lon, params.position.lat, params.position.alt)

        if (_this._positionsd[params.id] || _this._positionsd[params.id] instanceof Array) {
            if (_this._positionsd[params.id].length >= 2) {
                if (!Cesium.defined(_this._poly[params.id])) {
                    _this._poly[params.id] = new PolyLinePrimitive(_this._positionsd[params.id]);
                } else {
                    _this._positionsd[params.id].push(fromDegposition);
                }

            } else {
                _this._positionsd[params.id].push(fromDegposition);
            }
        } else {
            _this._positionsd[params.id] = [];
            _this._positionsd[params.id].push(fromDegposition);
        }


    }


    // 开始绘制移动模型轨迹
    startTransfromEnt(params) {
        var _this = this
        var viewer = window.viewer
        if (this._entitys[params.id]) {
            var fromDegposition = Cesium.Cartesian3.fromDegrees(params.position.lon, params.position.lat, params.position.alt)
            this._entitys[params.id]._position._value = fromDegposition;
            // let property = new Cesium.SampledPositionProperty();
            // let start = Cesium.JulianDate.now();
            // let stop = Cesium.JulianDate.addSeconds(start, 0.5, new Cesium.JulianDate());
            // var julianDate = Cesium.JulianDate.addSeconds(start, stop, new Cesium.JulianDate());
            // this._entitys[params.id]._position._value = property.addSample(julianDate, fromDegposition);
            if (params.ifDrawLine)
                this.addtransPolyLine(params)
            if (params.rotates) this.rotateEnt(params)
        } else {
            this.addEntity(params)
            if (params.ifDrawLine)
                this.addtransPolyLine(params)
        }
    }
    // 旋转模型
    rotateEnt(params) {
        var _this = this
        var viewer = window.viewer
        if (this._entitys[params.id]) {
            var hpr = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(params.rotates && params.rotates.heading || 0), Cesium.Math.toRadians(params.rotates && params.rotates.pitch || 0), Cesium.Math.toRadians(params.rotates && params.rotates.roll || 0));
            var orientation = Cesium.Transforms.headingPitchRollQuaternion(this._entitys[params.id]._position._value, hpr);
            this._entitys[params.id]._orientation._value = orientation
        }
    }
    ///删/
    // 清空
    clear() {
        for (const key in this._entitys) {
            if (this._entitys.hasOwnProperty.call(this._entitys, key)) {
                const element = this._entitys[key];
                window.viewer.entities.remove(element)
                window.viewer.entities.remove(this._polyLine[key])
                this._poly[key] = undefined;
                this._positionsd[key] = undefined;
                this._polyLine[key] = undefined;
                this._entitys[key] = undefined;
            }
        }
    }
}
export {
    DrawTransformCurve
  }