fetch("/api/projects")
  .then(res => res.json())
  .then(projects => {
    const list = document.getElementById("projects");
    const toc = document.getElementById("toc");

    projects.forEach((p, i) => {
      const li = document.createElement("li");
      li.id = `project-${i}`;

      const title = document.createElement("h3");
      title.textContent = p.title;

      const time = document.createElement("p");
      time.textContent = p.time;

      const body = document.createElement("div");
      body.innerHTML = p.body;

      li.append(title, time, body);
      list.appendChild(li);

      const item = document.createElement("li");
      const link = document.createElement("a");

      link.href = `#project-${i}`;
      link.textContent = p.title;
      
      item.appendChild(link);
      toc.appendChild(item);
    });
  });