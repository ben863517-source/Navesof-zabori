import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// A low-resolution additive light pass across the photograph.
export function MetalLight() {
  const canvas = useRef(null),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const el = canvas.current,
      gl = el.getContext("webgl", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
      });
    if (!gl) return;
    const shaders = [];
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      shaders.push(shader);
      return shader;
    }
    const program = gl.createProgram();
    gl.attachShader(
      program,
      compile(
        gl.VERTEX_SHADER,
        "attribute vec2 p; varying vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }",
      ),
    );
    gl.attachShader(
      program,
      compile(
        gl.FRAGMENT_SHADER,
        "precision mediump float; varying vec2 uv; uniform float t; void main(){float seam=uv.x+.28*uv.y-.64-.14*sin(t*.23); float glow=exp(-19.*abs(seam)); gl_FragColor=vec4(.91,.70,.44,glow*.105); }",
      ),
    );
    gl.linkProgram(program);
    const buffer = gl.createBuffer();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const pos = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "t");
    let frame = 0,
      previous = 0;
    function draw(now) {
      if (now - previous > 40) {
        gl.uniform1f(time, now / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        previous = now;
      }
      frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((shader) => gl.deleteShader(shader));
    };
  }, [reduced]);
  return (
    <canvas
      aria-hidden="true"
      ref={canvas}
      width="480"
      height="250"
      className="metalLight"
    />
  );
}
