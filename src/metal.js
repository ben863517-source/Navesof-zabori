export function illuminate(canvas) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    premultipliedAlpha: false,
  });
  if (!gl) return;
  const program = gl.createProgram();
  function attach(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
  );
  attach(
    gl.FRAGMENT_SHADER,
    `precision mediump float;
 uniform float t;
 void main(){
 vec2 uv=gl_FragCoord.xy/vec2(540.,248.);
 float d=uv.x+.18*uv.y-.52-.12*sin(t*.4);
 float shine=.08*exp(-22.*abs(d))+.08*exp(-170.*abs(d-.02));
 vec2 cell=gl_FragCoord.xy/15.;
 float seed=fract(sin(dot(floor(cell),vec2(57.,19.)))*413.);
 float sparkle=step(.94,seed)*(1.-smoothstep(.0,.08,length(fract(cell)-.5)))*pow(.5+.5*sin(t+seed*90.),4.);
 gl_FragColor=vec4(.98,.78,.51,shine+.68*sparkle);
 }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const t = gl.getUniformLocation(program, "t");
  let frame,
    last = 0;
  function render(now) {
    if (now - last > 42) {
      gl.uniform1f(t, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      last = now;
    }
    frame = requestAnimationFrame(render);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(render);
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
