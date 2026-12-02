fetch("/api/projects")
  .then(res => res.json())
  .then(projects => {
    const list = document.getElementById("projects");
    projects.forEach(p => {
      const li = document.createElement("li");

      const title = document.createElement("h2");
      title.textContent = p.title;

      const time = document.createElement("h3");
      time.textContent = p.time;

      const body = document.createElement("div");
      body.innerHTML = p.body;  

      li.append(title, time, body);
      list.appendChild(li);
    });
  });