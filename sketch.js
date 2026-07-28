var sketch = function (p) {
  var families = [
    { R: 4, r: 1, label: "Astroida 4:1" },
    { R: 5, r: 1, label: "Hypocyklida 5:1" },
    { R: 3, r: 1, label: "Deltoida 3:1" }
  ];
  var familyIndex = 0;
  var trace = [];
  var t = 0;

  function currentFamily() {
    return families[familyIndex];
  }

  function pointOnCurve(R, r, angle) {
    return {
      x: (R - r) * Math.cos(angle) + r * Math.cos(((R - r) / r) * angle),
      y: (R - r) * Math.sin(angle) - r * Math.sin(((R - r) / r) * angle)
    };
  }

  p.setup = function () {
    var canvas = p.createCanvas(920, 520);
    canvas.parent("p5-stage");
    p.frameRate(60);
  };

  p.draw = function () {
    var config = currentFamily();
    var margin = 28;
    var scale = Math.min((p.width / 2 - margin) / config.R, (p.height / 2 - margin) / config.R);
    var point = pointOnCurve(config.R, config.r, t);
    var rollingCenter = {
      x: (config.R - config.r) * Math.cos(t),
      y: (config.R - config.r) * Math.sin(t)
    };

    trace.push(point);

    p.background(247, 250, 255);
    p.push();
    p.translate(p.width / 2, p.height / 2);

    p.stroke(221, 232, 244);
    p.strokeWeight(1);
    for (var gx = -400; gx <= 400; gx += 40) {
      p.line(gx, -220, gx, 220);
    }
    for (var gy = -200; gy <= 200; gy += 40) {
      p.line(-440, gy, 440, gy);
    }

    p.noFill();
    p.stroke(15, 23, 42, 110);
    p.strokeWeight(2.2);
    p.circle(0, 0, 2 * config.R * scale);

    p.stroke(199, 154, 43, 130);
    p.strokeWeight(1.6);
    p.circle(0, 0, 2 * (config.R - config.r) * scale);

    p.stroke(37, 99, 235, 90);
    p.circle(rollingCenter.x * scale, rollingCenter.y * scale, 2 * config.r * scale);

    p.stroke(37, 99, 235);
    p.strokeWeight(3);
    p.beginShape();
    trace.forEach(function (pt) {
      p.vertex(pt.x * scale, pt.y * scale);
    });
    p.endShape();

    p.fill(199, 154, 43);
    p.noStroke();
    p.circle(point.x * scale, point.y * scale, 12);

    p.fill(16, 32, 58);
    p.circle(rollingCenter.x * scale, rollingCenter.y * scale, 8);
    p.pop();

    p.fill(16, 32, 58);
    p.noStroke();
    p.textSize(16);
    p.textStyle(p.BOLD);
    p.text("Symulacja: " + config.label, 24, 34);
    p.textStyle(p.NORMAL);
    p.text("Zewnetrzny okrag ma promien R, a niebieski tor miesci sie w nim w calosci", 24, 58);

    t += 0.03;
    if (t >= Math.PI * 2) {
      t = 0;
      trace = [];
      familyIndex = (familyIndex + 1) % families.length;
    }
  };
};

new p5(sketch);
