// The call to the app, alive like the table of the home page: the coffee gives off its vapour, the
// shadow of somebody talking crosses the table, and the phone goes on recording. One clear canvas
// over the drawing, painted only while it is in sight. Without WebGL the drawing stays as it is.
(function () {
  var VS = "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}";
  var FS = `precision highp float;varying vec2 v;uniform sampler2D G;uniform vec2 res,off,box,cup,air;uniform float k,cell,hour,on,side,typed,beat,fade;uniform vec4 clock;uniform mat3 M;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float lit(float d,float r,float c){float i=(4.-r)*3.+(2.-c);return mod(floor(d/pow(2.,i)+.001),2.);}
void main(){vec2 c=v*res,u=(c-off)/k;vec3 s3=M*vec3(u,1.);vec2 s=s3.xy/s3.z;vec4 o=vec4(0.);
 vec2 e=max(abs(s-vec2(201.,437.))-vec2(140.,376.),0.);float phone=length(e)-73.;
 vec2 w=vec2(side>0.?c.x:res.x-c.x,c.y)/box;
 if(w.x<1.&&w.y<1.&&phone>0.){vec2 q=clamp(w,.01,.99);float m=texture2D(G,(vec2(mod(cell,15.),floor(cell/15.))+q)/vec2(15.,12.)).r;
  float g=n(c*.55)*.6+n(c*1.3)*.4;
  float a=smoothstep(.30,.60,m+(g-.5)*.12)*smoothstep(1.,1.-fade,w.y)*.31*on;o=vec4(vec3(.286,.07,0.)*a,a);}
 vec2 q=(u-cup)/130.;float x=dot(q,air),y=dot(q,vec2(-air.y,air.x)),z=x+.35;
 if(z>0.&&z<4.2&&abs(y)<2.4){float j=z/4.2,cv=(.06+.42*j)*(n(vec2(z*.62-hour*.20,3.7))-.5)*2.;
  vec2 p=vec2(y-cv,z);p+=.34*(vec2(n(p*1.3+vec2(0.,-hour*.26)),n(p*1.3+vec2(7.3,-hour*.22)))-.5)*(.5+z*.5);
  float env=exp(-pow(abs(p.x)/(.30+.30*z),2.)*1.5);
  float d=n(vec2(p.x*1.9/(.7+.35*z),p.y*.62-hour*.30)+3.)*.62+n(vec2(p.x*3.6/(.7+.35*z),p.y*1.05-hour*.46)+11.)*.38;
  float f=clamp(env*smoothstep(.22,.92,d)*smoothstep(0.,1.1,z)*pow(1.-j,1.3)*mix(.62,1.15,smoothstep(.9,2.2,z)),0.,.55)*on;
  o=o*(1.-f)+vec4(vec3(1.,.985,.95)*f,f);}
 vec3 sheet=vec3(28.,28.,30.)/255.;
 if(s.x>77.+typed&&s.x<374.&&s.y>723.&&s.y<747.)o=vec4(sheet,1.);
 vec2 r=vec2((s.x-97.)/3.9024,(s.y-801.)/3.875+6.),i=floor(r+.5);
 if(i.x>=0.&&i.x<42.&&i.y>=0.&&i.y<13.){float R=1.;vec3 ink=vec3(44.,44.,46.)/255.;
  if(i.x<17.){float l=0.,y0=i.y-4.;if(y0>=0.&&y0<5.){if(i.x<3.)l=lit(clock.x,y0,i.x);else if(i.x>3.&&i.x<7.)l=lit(clock.y,y0,i.x-4.);else if(i.x==8.)l=(y0==1.||y0==3.)?1.:0.;else if(i.x>9.&&i.x<13.)l=lit(clock.z,y0,i.x-10.);else if(i.x>13.)l=lit(clock.w,y0,i.x-14.);}
   if(l>.5){ink=vec3(1.);R=1.608;}}
  else if(i.x>=19.){float b=i.x-19.,V=sin((b+.5)/23.*3.1416)*(.35+.65*abs(sin(b*.55-beat*7.)*cos(b*.23+beat*3.1)));
   if(abs(i.y-6.)<=floor(V*6.+.5))ink=vec3(1.,.231,0.);}
  float px=1.36/k,D=length((r-i)*vec2(3.9024,3.875));o=vec4(mix(sheet,ink,clamp((R-D)/px+.5,0.,1.)),1.);}
 gl_FragColor=o;}`;
  // Three by five dots a figure, read as one number.
  var FIGURES = ["010101101101010", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"].map(function (s) { return parseInt(s, 2); });
  // From the drawing to the points of the screen of its phone.
  var SCENES = {
    ltr: { cup: [1397, 393], air: [0.17, -0.985], M: [1.467353, -0.184721, 7.39516e-5, 0.241899, 1.471602, 5.93377e-5, -1349.3074, 62.7418, 1] },
    rtl: { cup: [-3, 203], air: [0.17, -0.985], M: [1.419587, -0.178708, 7.15444e-5, 0.234024, 1.423698, 5.74061e-5, -659.4717, -20.6126, 1] }
  };
  var people = new Image();
  people.src = "/assets/people.webp";

  function start(call) {
    var img = call.querySelector("img"), can = document.createElement("canvas");
    var gl = can.getContext("webgl", { antialias: false, alpha: true, powerPreference: "low-power" });
    if (!gl) return;
    var pr = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) {
      var o = gl.createShader(s[0]);
      gl.shaderSource(o, s[1]);
      gl.compileShader(o);
      gl.attachShader(pr, o);
    });
    gl.bindAttribLocation(pr, 0, "a");
    gl.linkProgram(pr);
    // The driver compiles on its own; the page does not wait for it.
    var ext = gl.getExtension("KHR_parallel_shader_compile"), next = window.requestIdleCallback || setTimeout;
    (function wait() {
      if (ext && !gl.getProgramParameter(pr, ext.COMPLETION_STATUS_KHR)) setTimeout(wait, 30);
      else next(function () { live(call, img, can, gl, pr); });
    })();
  }

  function live(call, img, can, gl, pr) {
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    var rtl = getComputedStyle(call).direction === "rtl", scene = SCENES[rtl ? "rtl" : "ltr"];
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, people);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    var U = {};
    ["res", "off", "box", "cup", "air", "k", "cell", "hour", "on", "side", "typed", "beat", "fade", "clock", "M"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    gl.uniform2fv(U.cup, scene.cup);
    gl.uniform2fv(U.air, scene.air);
    gl.uniformMatrix3fv(U.M, false, scene.M);
    gl.uniform1f(U.side, rtl ? -1 : 1);

    function layout() {
      var W = call.clientWidth, H = call.clientHeight, w = img.offsetWidth, hh = img.offsetHeight;
      if (!W || !w) return;
      var D = Math.min(devicePixelRatio || 1, 2), at = getComputedStyle(img).objectPosition.split(" ").map(parseFloat);
      var k = Math.max(w / 1536, hh / 864), stacked = hh < H - 1, tall = stacked ? hh : H;
      can.width = Math.round(W * D);
      can.height = Math.round(H * D);
      gl.viewport(0, 0, can.width, can.height);
      gl.uniform2f(U.res, can.width, can.height);
      gl.uniform2f(U.off, (img.offsetLeft + (w - 1536 * k) * at[0] / 100) * D, (img.offsetTop + (hh - 864 * k) * at[1] / 100) * D);
      gl.uniform1f(U.k, k * D);
      gl.uniform2f(U.box, tall * 0.8 * D, tall * D);
      gl.uniform1f(U.fade, stacked ? 0.3 : 0.001);
    }
    var time = 0, last = 0, frame = 0, seen = false;
    function paint() {
      var sec = 2643 + Math.floor(time), m = Math.floor(sec / 60) % 60, s = sec % 60, beat = Math.floor(time * 12) / 12;
      gl.uniform4f(U.clock, FIGURES[Math.floor(m / 10)], FIGURES[m % 10], FIGURES[Math.floor(s / 10)], FIGURES[s % 10]);
      gl.uniform1f(U.cell, Math.floor(time * 12) % 180);
      gl.uniform1f(U.hour, time + 7);
      gl.uniform1f(U.beat, beat);
      gl.uniform1f(U.on, Math.min(1, time / 1.4));
      gl.uniform1f(U.typed, Math.floor(Math.max(0, time - 0.6) * 14) * 8);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    // Thirty pictures a second are enough for vapour, and half the work.
    function tick(now) {
      frame = seen ? requestAnimationFrame(tick) : 0;
      if (last && now - last < 30) return;
      time += last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      paint();
    }
    can.setAttribute("aria-hidden", "true");
    img.after(can);
    new ResizeObserver(function () { layout(); paint(); }).observe(call);
    new IntersectionObserver(function (e) {
      seen = e[e.length - 1].isIntersecting;
      last = 0;
      if (seen && !frame) frame = requestAnimationFrame(tick);
    }).observe(call);
  }

  people.decode().then(function () {
    var near = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        near.unobserve(e.target);
        start(e.target);
      });
    }, { rootMargin: "300px" });
    document.querySelectorAll(".call").forEach(function (c) { near.observe(c); });
  }, function () {});
})();
