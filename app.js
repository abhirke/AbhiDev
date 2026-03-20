// ===== Tool Definitions =====
const tools = {
  "unit-converter": {
    title: "Unit Converter",
    html: `
      <p class="description">Convert between common engineering units — length, mass, temperature, pressure, and more.</p>
      <div class="card">
        <h3>Convert</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Category</label>
            <select id="uc-category">
              <option value="length">Length</option>
              <option value="mass">Mass</option>
              <option value="temperature">Temperature</option>
              <option value="pressure">Pressure</option>
              <option value="force">Force</option>
              <option value="energy">Energy</option>
              <option value="power">Power</option>
              <option value="speed">Speed</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Value</label>
            <input type="number" id="uc-value" placeholder="Enter value" />
          </div>
          <div class="form-group">
            <label>From</label>
            <select id="uc-from"></select>
          </div>
          <div class="form-group">
            <label>To</label>
            <select id="uc-to"></select>
          </div>
          <button class="calc-btn" onclick="convertUnit()">Convert</button>
        </div>
        <div class="result-box" id="uc-result">—</div>
      </div>
    `,
    init() {
      const cat = document.getElementById("uc-category");
      const updateUnits = () => {
        const units = unitData[cat.value];
        ["uc-from", "uc-to"].forEach((id, i) => {
          const sel = document.getElementById(id);
          sel.innerHTML = Object.keys(units)
            .map((u, j) => `<option value="${u}" ${j === i ? "selected" : ""}>${u}</option>`)
            .join("");
        });
      };
      cat.addEventListener("change", updateUnits);
      updateUnits();
    },
  },

  "beam-calc": {
    title: "Beam Calculator",
    html: `
      <p class="description">Calculate deflection, bending moment, and shear force for a simply supported beam with a point load at center.</p>
      <div class="card">
        <h3>Simply Supported Beam — Center Point Load</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Load P (N)</label>
            <input type="number" id="beam-load" placeholder="e.g. 1000" />
          </div>
          <div class="form-group">
            <label>Span L (m)</label>
            <input type="number" id="beam-span" placeholder="e.g. 5" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Elastic Modulus E (GPa)</label>
            <input type="number" id="beam-E" placeholder="e.g. 200" />
          </div>
          <div class="form-group">
            <label>Moment of Inertia I (cm4)</label>
            <input type="number" id="beam-I" placeholder="e.g. 1000" />
          </div>
          <button class="calc-btn" onclick="calcBeam()">Calculate</button>
        </div>
        <div class="result-box" id="beam-result">—</div>
      </div>
    `,
  },

  "ohms-law": {
    title: "Ohm's Law",
    html: `
      <p class="description">Calculate voltage, current, resistance, or power. Fill in any two fields.</p>
      <div class="card">
        <h3>V = I x R | P = V x I</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Voltage V (V)</label>
            <input type="number" id="ohm-v" placeholder="Voltage" />
          </div>
          <div class="form-group">
            <label>Current I (A)</label>
            <input type="number" id="ohm-i" placeholder="Current" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Resistance R (Ohm)</label>
            <input type="number" id="ohm-r" placeholder="Resistance" />
          </div>
          <div class="form-group">
            <label>Power P (W)</label>
            <input type="number" id="ohm-p" placeholder="Power" />
          </div>
          <button class="calc-btn" onclick="calcOhm()">Calculate</button>
        </div>
        <div class="result-box" id="ohm-result">—</div>
      </div>
    `,
  },

  "fluid-flow": {
    title: "Fluid Flow",
    html: `
      <p class="description">Calculate Reynolds number, flow velocity, and pressure drop in a pipe.</p>
      <div class="card">
        <h3>Reynolds Number & Flow</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Pipe Diameter D (m)</label>
            <input type="number" id="ff-d" placeholder="e.g. 0.05" />
          </div>
          <div class="form-group">
            <label>Flow Velocity v (m/s)</label>
            <input type="number" id="ff-v" placeholder="e.g. 2" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Fluid Density rho (kg/m3)</label>
            <input type="number" id="ff-rho" placeholder="e.g. 1000" />
          </div>
          <div class="form-group">
            <label>Dynamic Viscosity mu (Pa.s)</label>
            <input type="number" id="ff-mu" placeholder="e.g. 0.001" />
          </div>
          <button class="calc-btn" onclick="calcFluid()">Calculate</button>
        </div>
        <div class="result-box" id="ff-result">—</div>
      </div>
    `,
  },

  "stress-strain": {
    title: "Stress & Strain",
    html: `
      <p class="description">Calculate engineering stress, strain, and Young's modulus from test data.</p>
      <div class="card">
        <h3>Stress = F / A | Strain = dL / L0 | E = Stress / Strain</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Force F (N)</label>
            <input type="number" id="ss-force" placeholder="e.g. 50000" />
          </div>
          <div class="form-group">
            <label>Cross-section Area A (mm2)</label>
            <input type="number" id="ss-area" placeholder="e.g. 100" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Original Length L0 (mm)</label>
            <input type="number" id="ss-L0" placeholder="e.g. 200" />
          </div>
          <div class="form-group">
            <label>Change in Length dL (mm)</label>
            <input type="number" id="ss-dL" placeholder="e.g. 0.5" />
          </div>
          <button class="calc-btn" onclick="calcStress()">Calculate</button>
        </div>
        <div class="result-box" id="ss-result">—</div>
      </div>
    `,
  },

  "heat-transfer": {
    title: "Heat Transfer",
    html: `
      <p class="description">Calculate heat transfer through conduction.</p>
      <div class="card">
        <h3>Conduction: Q = k x A x dT / d</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Thermal Conductivity k (W/m.K)</label>
            <input type="number" id="ht-k" placeholder="e.g. 50" />
          </div>
          <div class="form-group">
            <label>Area A (m2)</label>
            <input type="number" id="ht-a" placeholder="e.g. 1" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Temp Difference dT (C)</label>
            <input type="number" id="ht-dt" placeholder="e.g. 100" />
          </div>
          <div class="form-group">
            <label>Thickness d (m)</label>
            <input type="number" id="ht-d" placeholder="e.g. 0.01" />
          </div>
          <button class="calc-btn" onclick="calcHeat()">Calculate</button>
        </div>
        <div class="result-box" id="ht-result">—</div>
      </div>
    `,
  },

  "gear-calc": {
    title: "Gear Calculator",
    html: `
      <p class="description">Calculate gear ratio, output speed, and torque for a simple gear pair.</p>
      <div class="card">
        <h3>Gear Ratio & Torque</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Driver Teeth (Z1)</label>
            <input type="number" id="gear-z1" placeholder="e.g. 20" />
          </div>
          <div class="form-group">
            <label>Driven Teeth (Z2)</label>
            <input type="number" id="gear-z2" placeholder="e.g. 40" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Input Speed (RPM)</label>
            <input type="number" id="gear-rpm" placeholder="e.g. 1500" />
          </div>
          <div class="form-group">
            <label>Input Torque (N.m)</label>
            <input type="number" id="gear-torque" placeholder="e.g. 10" />
          </div>
          <button class="calc-btn" onclick="calcGear()">Calculate</button>
        </div>
        <div class="result-box" id="gear-result">—</div>
      </div>
    `,
  },

  "moment-inertia": {
    title: "Moment of Inertia",
    html: `
      <p class="description">Calculate moment of inertia and section modulus for common cross-sections.</p>
      <div class="card">
        <h3>Cross-Section Properties</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Shape</label>
            <select id="moi-shape">
              <option value="rect">Rectangle</option>
              <option value="circle">Circle</option>
              <option value="hollow-circle">Hollow Circle</option>
              <option value="i-beam">I-Beam (approx)</option>
            </select>
          </div>
        </div>
        <div id="moi-inputs"></div>
        <button class="calc-btn" onclick="calcMOI()" style="margin-top:12px;">Calculate</button>
        <div class="result-box" id="moi-result">—</div>
      </div>
    `,
    init() {
      const shape = document.getElementById("moi-shape");
      const updateInputs = () => {
        const container = document.getElementById("moi-inputs");
        const configs = {
          rect: [["Width b (mm)", "moi-b"], ["Height h (mm)", "moi-h"]],
          circle: [["Diameter d (mm)", "moi-d"]],
          "hollow-circle": [["Outer Diameter D (mm)", "moi-D"], ["Inner Diameter d (mm)", "moi-di"]],
          "i-beam": [["Flange Width b (mm)", "moi-ib"], ["Total Height h (mm)", "moi-ih"], ["Flange Thickness tf (mm)", "moi-tf"], ["Web Thickness tw (mm)", "moi-tw"]],
        };
        const fields = configs[shape.value];
        container.innerHTML = '<div class="form-row">' + fields
          .map(function(f) { return '<div class="form-group"><label>' + f[0] + '</label><input type="number" id="' + f[1] + '" placeholder="Enter value" /></div>'; })
          .join("") + '</div>';
      };
      shape.addEventListener("change", updateInputs);
      updateInputs();
    },
  },
};

// ===== Unit Conversion Data =====
const unitData = {
  length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
  mass: { mg: 1e-6, g: 0.001, kg: 1, tonne: 1000, oz: 0.0283495, lb: 0.453592 },
  temperature: { "C": "C", "F": "F", "K": "K" },
  pressure: { Pa: 1, kPa: 1000, MPa: 1e6, bar: 1e5, atm: 101325, psi: 6894.76, mmHg: 133.322 },
  force: { N: 1, kN: 1000, MN: 1e6, lbf: 4.44822, kgf: 9.80665 },
  energy: { J: 1, kJ: 1000, MJ: 1e6, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.06 },
  power: { W: 1, kW: 1000, MW: 1e6, hp: 745.7 },
  speed: { "m/s": 1, "km/h": 0.27778, "ft/s": 0.3048, mph: 0.44704, knot: 0.51444 },
};

// ===== Calculation Functions =====
function convertUnit() {
  var cat = document.getElementById("uc-category").value;
  var val = parseFloat(document.getElementById("uc-value").value);
  var from = document.getElementById("uc-from").value;
  var to = document.getElementById("uc-to").value;
  var result = document.getElementById("uc-result");

  if (isNaN(val)) { result.textContent = "Please enter a value"; result.className = "result-box error"; return; }

  if (cat === "temperature") {
    var celsius;
    if (from === "C") celsius = val;
    else if (from === "F") celsius = (val - 32) * 5 / 9;
    else celsius = val - 273.15;

    var output;
    if (to === "C") output = celsius;
    else if (to === "F") output = celsius * 9 / 5 + 32;
    else output = celsius + 273.15;

    result.textContent = val + " " + from + " = " + output.toFixed(4) + " " + to;
    result.className = "result-box";
    return;
  }

  var units = unitData[cat];
  var converted = val * units[from] / units[to];
  result.textContent = val + " " + from + " = " + converted.toPrecision(6) + " " + to;
  result.className = "result-box";
}

function calcBeam() {
  var P = parseFloat(document.getElementById("beam-load").value);
  var L = parseFloat(document.getElementById("beam-span").value);
  var E = parseFloat(document.getElementById("beam-E").value) * 1e9;
  var I = parseFloat(document.getElementById("beam-I").value) * 1e-8;
  var result = document.getElementById("beam-result");

  if ([P, L, E, I].some(isNaN)) { result.textContent = "Fill in all fields"; result.className = "result-box error"; return; }

  var Mmax = (P * L) / 4;
  var Vmax = P / 2;
  var deflection = (P * Math.pow(L, 3)) / (48 * E * I);

  result.textContent = "Max Moment: " + Mmax.toFixed(2) + " N.m | Max Shear: " + Vmax.toFixed(2) + " N | Max Deflection: " + (deflection * 1000).toFixed(4) + " mm";
  result.className = "result-box";
}

function calcOhm() {
  var V = parseFloat(document.getElementById("ohm-v").value);
  var I = parseFloat(document.getElementById("ohm-i").value);
  var R = parseFloat(document.getElementById("ohm-r").value);
  var P = parseFloat(document.getElementById("ohm-p").value);
  var result = document.getElementById("ohm-result");

  var known = [!isNaN(V), !isNaN(I), !isNaN(R), !isNaN(P)].filter(Boolean).length;
  if (known < 2) { result.textContent = "Enter at least 2 values"; result.className = "result-box error"; return; }

  if (!isNaN(V) && !isNaN(I)) { R = V / I; P = V * I; }
  else if (!isNaN(V) && !isNaN(R)) { I = V / R; P = V * I; }
  else if (!isNaN(I) && !isNaN(R)) { V = I * R; P = V * I; }
  else if (!isNaN(V) && !isNaN(P)) { I = P / V; R = V / I; }
  else if (!isNaN(I) && !isNaN(P)) { V = P / I; R = V / I; }
  else if (!isNaN(R) && !isNaN(P)) { V = Math.sqrt(P * R); I = V / R; }

  result.textContent = "V = " + V.toFixed(4) + " V | I = " + I.toFixed(4) + " A | R = " + R.toFixed(4) + " Ohm | P = " + P.toFixed(4) + " W";
  result.className = "result-box";
}

function calcFluid() {
  var D = parseFloat(document.getElementById("ff-d").value);
  var v = parseFloat(document.getElementById("ff-v").value);
  var rho = parseFloat(document.getElementById("ff-rho").value);
  var mu = parseFloat(document.getElementById("ff-mu").value);
  var result = document.getElementById("ff-result");

  if ([D, v, rho, mu].some(isNaN)) { result.textContent = "Fill in all fields"; result.className = "result-box error"; return; }

  var Re = (rho * v * D) / mu;
  var flowType = Re < 2300 ? "Laminar" : Re < 4000 ? "Transitional" : "Turbulent";
  var Q = v * Math.PI * Math.pow(D / 2, 2);

  result.textContent = "Re = " + Re.toFixed(0) + " (" + flowType + ") | Flow Rate Q = " + (Q * 1000).toFixed(4) + " L/s";
  result.className = "result-box";
}

function calcStress() {
  var F = parseFloat(document.getElementById("ss-force").value);
  var A = parseFloat(document.getElementById("ss-area").value);
  var L0 = parseFloat(document.getElementById("ss-L0").value);
  var dL = parseFloat(document.getElementById("ss-dL").value);
  var result = document.getElementById("ss-result");

  if ([F, A, L0, dL].some(isNaN)) { result.textContent = "Fill in all fields"; result.className = "result-box error"; return; }

  var stress = F / A;
  var strain = dL / L0;
  var E = stress / strain;

  result.textContent = "Stress = " + stress.toFixed(2) + " MPa | Strain = " + strain.toFixed(6) + " | E = " + (E / 1000).toFixed(2) + " GPa";
  result.className = "result-box";
}

function calcHeat() {
  var k = parseFloat(document.getElementById("ht-k").value);
  var A = parseFloat(document.getElementById("ht-a").value);
  var dT = parseFloat(document.getElementById("ht-dt").value);
  var d = parseFloat(document.getElementById("ht-d").value);
  var result = document.getElementById("ht-result");

  if ([k, A, dT, d].some(isNaN)) { result.textContent = "Fill in all fields"; result.className = "result-box error"; return; }

  var Q = (k * A * dT) / d;
  result.textContent = "Heat Transfer Rate Q = " + Q.toFixed(2) + " W (" + (Q / 1000).toFixed(4) + " kW)";
  result.className = "result-box";
}

function calcGear() {
  var Z1 = parseFloat(document.getElementById("gear-z1").value);
  var Z2 = parseFloat(document.getElementById("gear-z2").value);
  var rpm = parseFloat(document.getElementById("gear-rpm").value);
  var torque = parseFloat(document.getElementById("gear-torque").value);
  var result = document.getElementById("gear-result");

  if ([Z1, Z2, rpm, torque].some(isNaN)) { result.textContent = "Fill in all fields"; result.className = "result-box error"; return; }

  var ratio = Z2 / Z1;
  var outputRPM = rpm / ratio;
  var outputTorque = torque * ratio;

  result.textContent = "Gear Ratio: " + ratio.toFixed(3) + " | Output Speed: " + outputRPM.toFixed(1) + " RPM | Output Torque: " + outputTorque.toFixed(2) + " N.m";
  result.className = "result-box";
}

function calcMOI() {
  var shape = document.getElementById("moi-shape").value;
  var result = document.getElementById("moi-result");
  var I, Z, ymax;

  try {
    if (shape === "rect") {
      var b = parseFloat(document.getElementById("moi-b").value);
      var h = parseFloat(document.getElementById("moi-h").value);
      I = (b * Math.pow(h, 3)) / 12;
      ymax = h / 2;
    } else if (shape === "circle") {
      var d = parseFloat(document.getElementById("moi-d").value);
      I = (Math.PI * Math.pow(d, 4)) / 64;
      ymax = d / 2;
    } else if (shape === "hollow-circle") {
      var D = parseFloat(document.getElementById("moi-D").value);
      var di = parseFloat(document.getElementById("moi-di").value);
      I = (Math.PI * (Math.pow(D, 4) - Math.pow(di, 4))) / 64;
      ymax = D / 2;
    } else if (shape === "i-beam") {
      var ib = parseFloat(document.getElementById("moi-ib").value);
      var ih = parseFloat(document.getElementById("moi-ih").value);
      var tf = parseFloat(document.getElementById("moi-tf").value);
      var tw = parseFloat(document.getElementById("moi-tw").value);
      var hw = ih - 2 * tf;
      I = (ib * Math.pow(ih, 3) - (ib - tw) * Math.pow(hw, 3)) / 12;
      ymax = ih / 2;
    }

    if (isNaN(I)) throw new Error();
    Z = I / ymax;

    result.textContent = "I = " + I.toFixed(2) + " mm4 | Section Modulus Z = " + Z.toFixed(2) + " mm3";
    result.className = "result-box";
  } catch (e) {
    result.textContent = "Fill in all fields";
    result.className = "result-box error";
  }
}

// ===== Navigation =====
var navBtns = document.querySelectorAll(".nav-btn");
var content = document.getElementById("content");
var toolTitle = document.getElementById("toolTitle");
var sidebar = document.getElementById("sidebar");
var menuToggle = document.getElementById("menuToggle");

function showTool(id) {
  var tool = tools[id];
  if (!tool) return;

  navBtns.forEach(function(btn) { btn.classList.toggle("active", btn.dataset.tool === id); });
  toolTitle.textContent = tool.title;
  content.innerHTML = '<div class="tool-panel active">' + tool.html + '</div>';
  if (tool.init) tool.init();
  sidebar.classList.remove("open");
}

navBtns.forEach(function(btn) {
  btn.addEventListener("click", function() { showTool(btn.dataset.tool); });
});

menuToggle.addEventListener("click", function() { sidebar.classList.toggle("open"); });

// Init first tool
showTool("unit-converter");