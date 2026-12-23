# Jean Mugabe — Portfolio

My personal portfolio website, showing the web applications I've built for real people and organizations.

**Live site:** https://jean-portofolio.web.app

## Featured projects

| Project | What it is | Links |
| --- | --- | --- |
| Forgotten Talents Foundation | React and Firebase platform for submitting, reviewing, and showcasing talent, secured with Firestore and Storage rules | [Live](https://forgotten-talents-foundation.web.app) · [Code](https://github.com/mugabebertrand/forgotten-talents-foundation) |
| ASEVIF North America | Responsive website for an alumni organization's mission, leadership, and events | [Live](https://asevif-canada-usa.web.app) · [Code](https://github.com/mugabebertrand/asevif-canada-usa) |
| Song Vault | Full-stack app for musicians to save songs with key, chords, lyrics, and YouTube references, and build rehearsal playlists | [Live](https://jean-song-vault.web.app) · [Code](https://github.com/mugabebertrand/my-song-vault) |
| Internship Tracker | Java console app built as a team object-oriented programming project | [Code](https://github.com/mugabebertrand/internship-tracker) |

## Built with

- **React** and **React Router** for the pages (Home, About, Projects, Contact)
- **Vite** for development and builds
- **CSS** for a custom, responsive design
- **Firebase Hosting** for deployment

## Project structure

```
src/
  components/   Navbar, Footer, ProjectCard
  pages/        Home, About, Projects, Contact
public/         Résumé PDF and icons
```

Projects are listed as data in `src/pages/Projects.jsx`. Each project card shows a **View Project** button when it has a live link and a **GitHub** button when it has a code link.

## Run it locally

```bash
npm install
npm run dev
```

## Update and deploy

```bash
git add .
git commit -m "Describe the change, for example: Add Song Vault live link"
git push

npm run build
firebase deploy --only hosting
```

Commit messages start with an action word (Add, Fix, Update, Remove) and say what changed in under 10 words.

## Contact

- Email: mugabebertrand@gmail.com
- LinkedIn: [jean-j-bertrand-mugabe](https://www.linkedin.com/in/jean-j-bertrand-mugabe)
- GitHub: [mugabebertrand](https://github.com/mugabebertrand)
