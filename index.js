const express = require('express');
const app = express();

const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>RajuCloudIconHub - Node.js App</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #f4f7fb; color: #172033; }
            main { max-width: 760px; margin: auto; padding: 32px; background: white; border-radius: 12px; }
            h1 { color: #1456a0; }
            code { background: #eef2f7; padding: 3px 6px; border-radius: 4px; }
        </style>
    </head>
    <body>
      <main>
        <h1>Welcome to RajuCloudIconHub</h1>
        <p>Your Node.js application is running successfully inside a Docker container.</p>
        <p>Health endpoint: <code>/api/health</code></p>
        <p>Courses endpoint: <code>/api/courses</code></p>
      </main>
    </body>
    </html>
    `);
});

app.get('/api/health', (req, res) => {
    res.json({
        status: "Healthy",
        application: "RajuCloudIconHub",
        framework: "Node.js (Express)"
    });
});

app.get('/api/courses', (req, res) => {
    const courses = [
        { id: 1, name: "Azure DevOps", duration: "8 weeks" },
        { id: 2, name: "Terraform on Azure", duration: "6 weeks" },
        { id: 3, name: "Docker and Kubernetes", duration: "6 weeks" }
    ];
    res.json(courses);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
