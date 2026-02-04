// Hermite smoothstep function: 6t⁵ - 15t⁴ + 10t³
function smoothstep(t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return 6 * Math.pow(t, 5) - 15 * Math.pow(t, 4) + 10 * Math.pow(t, 3);
}

// Get canvas and context
const canvas = document.getElementById('smoothstepCanvas');
const ctx = canvas.getContext('2d');

// Set canvas dimensions
const width = 800;
const height = 600;
canvas.width = width;
canvas.height = height;

// Padding for axes and labels
const padding = 50;

// Coordinate transformation functions
function worldToCanvasX(x) {
    return padding + (x * (width - 2 * padding));
}

function worldToCanvasY(y) {
    // Flip y-axis (canvas y increases downward)
    return height - padding - (y * (height - 2 * padding));
}

function canvasToWorldX(canvasX) {
    return (canvasX - padding) / (width - 2 * padding);
}

// Draw axes
function drawAxes() {
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;

    // X-axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Y-axis
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();

    // Grid lines
    ctx.strokeStyle = '#f0f0f0';
    for (let i = 0; i <= 10; i++) {
        const x = padding + (i / 10) * (width - 2 * padding);
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();

        const y = padding + (i / 10) * (height - 2 * padding);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('0', padding, height - padding + 20);
    ctx.fillText('1', width - padding, height - padding + 20);
    ctx.textAlign = 'right';
    ctx.fillText('0', padding - 10, height - padding);
    ctx.fillText('1', padding - 10, padding);
}

// Draw the smoothstep function
function drawFunction() {
    ctx.strokeStyle = '#2196F3';
    ctx.lineWidth = 3;
    ctx.beginPath();

    const samples = 200;
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const y = smoothstep(t);
        const x = worldToCanvasX(t);
        const canvasY = worldToCanvasY(y);

        if (i === 0) {
            ctx.moveTo(x, canvasY);
        } else {
            ctx.lineTo(x, canvasY);
        }
    }

    ctx.stroke();
}

// Draw highlight at mouse position
function drawHighlight(mouseX) {
    // Clamp mouseX to valid range
    const clampedX = Math.max(0, Math.min(1, mouseX));
    const y = smoothstep(clampedX);

    const canvasX = worldToCanvasX(clampedX);
    const canvasY = worldToCanvasY(y);

    // Draw vertical line from x-axis to point
    ctx.strokeStyle = '#FF9800';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvasX, height - padding);
    ctx.lineTo(canvasX, canvasY);
    ctx.stroke();

    // Draw horizontal line (crosshair)
    ctx.beginPath();
    ctx.moveTo(padding, canvasY);
    ctx.lineTo(width - padding, canvasY);
    ctx.stroke();

    // Reset line dash
    ctx.setLineDash([]);

    // Draw point/circle at (x, y)
    ctx.fillStyle = '#FF5722';
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, 6, 0, 2 * Math.PI);
    ctx.fill();

    // Draw outline for point
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Optional: Display coordinates
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    const coordText = `x: ${clampedX.toFixed(3)}, y: ${y.toFixed(3)}`;
    ctx.fillText(coordText, canvasX + 10, canvasY - 10);
}

// Main draw function
function draw(mouseX = null) {
    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw background
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);

    // Draw axes and grid
    drawAxes();

    // Draw function
    drawFunction();

    // Draw highlight if mouse is over canvas
    if (mouseX !== null) {
        drawHighlight(mouseX);
    }
}

// Mouse move handler
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const canvasX = e.clientX - rect.left;
    const worldX = canvasToWorldX(canvasX);

    // Only highlight if mouse is within valid x range
    if (worldX >= 0 && worldX <= 1) {
        draw(worldX);
    } else {
        draw(null);
    }
});

// Mouse leave handler - remove highlight
canvas.addEventListener('mouseleave', () => {
    draw(null);
});

// Initial draw
draw();
