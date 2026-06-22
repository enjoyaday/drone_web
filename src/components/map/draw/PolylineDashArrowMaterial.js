export default class PolylineDashArrowMaterial {
	constructor() {
		this.definitionChanged = new Cesium.Event();
		Cesium.Material._materialCache.addMaterial('PolylineDashArrowMaterial', {
			fabric: {
				type: 'PolylineDashArrowMaterial',
        uniforms: {
            color: new Cesium.Color(0,1,1,1),
            directionColor: new Cesium.Color(1,1,1,1),
            outlineColor: new Cesium.Color(1,1,1,1),
            outlineWidth: 0
        },
				source: `
              uniform vec4 color;
              uniform vec4 directionColor;     
              uniform vec4 outlineColor;        
              uniform float outlineWidth;      
              in float v_width;              
              in float v_polylineAngle;         
              const float fragLength = 100.0;   
              const float startPosition = 0.45; 
              const float endPosition = 0.55;  
              mat2 rotate(float rad) {
                float c = cos(rad);
                float s = sin(rad);
                return mat2(c, s, -s, c);
              }
              float getPointOnLine(vec2 p0, vec2 p1, float x) {
                float slope = (p0.y - p1.y) / (p0.x - p1.x); 
                return slope * (x - p0.x) + p0.y; 
              }
              czm_material czm_getMaterial(czm_materialInput materialInput) {
                czm_material material = czm_getDefaultMaterial(materialInput);
                vec2 st = materialInput.st; 
                float halfInteriorWidth = 0.5 * (v_width - outlineWidth) / v_width;
                float b = step(0.5 - halfInteriorWidth, st.t);
                b *= 1.0 - step(0.5 + halfInteriorWidth, st.t); 
                float d1 = abs(st.t - (0.5 - halfInteriorWidth));
                float d2 = abs(st.t - (0.5 + halfInteriorWidth));
                float dist = min(d1, d2);
                vec4 currentColor = mix(outlineColor, color, b);
                vec4 outColor = czm_antialias(outlineColor, color, currentColor, dist);
                outColor = czm_gammaCorrect(outColor); 
                vec2 pos = rotate(v_polylineAngle) * gl_FragCoord.xy; 
                float maskS = fract( pos.x / (fragLength * czm_pixelRatio)); 
                float maskT = st.t;    
                bool isDirection = (maskS > startPosition) && (maskS <= endPosition);
                vec4 fragColor;
                if (isDirection) { 
                  float arrowWidth = (endPosition - startPosition) / 2.0;
                  float midS = startPosition + arrowWidth;
                  float t = 1.0;
                  if (maskS < midS) { 
                    vec2 center = vec2(midS, 0.5);
                    float ptOnUpperLine = getPointOnLine(vec2(startPosition, 1.0), center, maskS); 
                    float ptOnLowerLine = getPointOnLine(vec2(startPosition, 0.0), center, maskS); 
                    t *= 1.0 - step(ptOnUpperLine, maskT);       
                    t *= step(ptOnLowerLine, maskT);             
                    t = 1.0 - t;                                
                  } else {                                       
                    vec2 center = vec2(endPosition, 0.5);
                    float ptOnUpperLine = getPointOnLine(vec2(midS, 1.0), center, maskS); 
                    float ptOnLowerLine = getPointOnLine(vec2(midS, 0.0), center, maskS);
                    t *= 1.0 - step(ptOnUpperLine, maskT);             
                    t *= step(ptOnLowerLine, maskT); 
                  }
                  vec4 outsideColor = outColor;
                  vec4 currentColor = mix(outsideColor, directionColor, clamp(t, 0.0, 1.0));
                  fragColor = currentColor;
                } else {
                  fragColor = outColor;
                }
                fragColor = czm_gammaCorrect(fragColor);
                material.diffuse = fragColor.rgb;
                material.alpha = fragColor.a;
                return material;
              }
                `,
			},
			translucent: true,
		});
	}
	getType() {
		// 返回材质类型
		return 'PolylineDashArrowMaterial';
	}
	equals(other) {
		// 判断两个材质是否相等
		return other instanceof PolylineDashArrowMaterial;
	}
	getValue(time, result) {
		// result 是着色器的unifrom
		// console.log(result, 'result')
		let t = performance.now() / 1000;
		t = t % 1;
		result.uTime = t;
		return result;
	}
}
