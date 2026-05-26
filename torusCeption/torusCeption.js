function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
}

async function drawTorus(direction, offset = 0) {
    switch (direction.toLowerCase()) {
        case 'l':
            rotateY(radians((frameCount + offset) * (speed * -1)));
            break;

        case 'r':
            rotateY(radians((frameCount + offset) * (speed)));
            break;

        case 'u':
            rotateX(radians((frameCount + offset) * (speed)));
            break;

        case 'd':
            rotateX(radians((frameCount + offset) * (speed * -1)));
            break;

        case 'ul':
        case 'lu':
            rotateY(radians((frameCount + offset) * (speed * -1)));
            rotateX(radians((frameCount + offset) * (speed)));
            break;

        case 'dl':
        case 'ld':
            rotateY(radians((frameCount + offset) * (speed * -1)));
            rotateX(radians((frameCount + offset) * (speed * -1)));
            break;

        case 'ur':
        case 'ru':
            rotateY(radians((frameCount + offset) * (speed)));
            rotateX(radians((frameCount + offset) * (speed)));
            break;

        case 'dr':
        case 'rd':
            rotateY(radians((frameCount + offset) * (speed)));
            rotateX(radians((frameCount + offset) * (speed * -1)));
            break;

        default:
            rotateZ(radians((frameCount + offset) * (-speed)));
            break;
    }

    box(500, 500, 100, 3, 3);
    circle(0, 0, 600);
    torus(200, 70, 24, 16, 20)
}

let scale;
let speed = 2;
let colorSpeed = .02;

async function draw() {
    background(map(cos(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(sin(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(cos(frameCount * colorSpeed + 600), -1, 1, 0, 255));

    stroke(map(sin(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(cos(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(sin(frameCount * colorSpeed + 600), -1, 1, 0, 255));

    strokeWeight(cos(map(frameCount / 100, -1, 1, 0, 3)));
    noFill();

    scale = map(sin(frameCount * 0.03), -1, 1, -250, 250);
    scaleOffset = map(cos(frameCount * 0.03), -1, 1, -250, 250);

    await drawTorus('center');
    await resetMatrix();

    translate(scale, 0, 0);
    await drawTorus('d');
    await resetMatrix();

    translate(0, scale, 0);
    await drawTorus('l');
    await resetMatrix();

    translate(-scale, 0, 0);
    await drawTorus('u');
    await resetMatrix();

    translate(0, -scale, 0);
    await drawTorus('r');
    await resetMatrix();
}
