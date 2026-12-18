# Muhammad Ahad — Portfolio

A responsive React portfolio with Docker support and an automated GitHub Pages
deployment workflow.

## Run locally with Node.js

Requirements: Node.js and npm.

```sh
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Run locally with Docker on Ubuntu

Install and start Docker Engine, then verify the service:

```sh
sudo apt update
sudo apt install docker.io
sudo systemctl enable --now docker
docker --version
sudo systemctl status docker --no-pager
```

Build the image and run the portfolio:

```sh
sudo docker build -t muhammad-ahad-portfolio .
sudo docker run --detach --name muhammad-ahad-portfolio --publish 8080:80 muhammad-ahad-portfolio
sudo docker ps
sudo docker images
```

Open [http://localhost:8080](http://localhost:8080). Stop and remove the
container when finished:

```sh
sudo docker stop muhammad-ahad-portfolio
sudo docker rm muhammad-ahad-portfolio
```

## Publish the source to your GitHub repository

Create an empty repository in your own GitHub account first. Check the
configured remote before pushing; this checkout may have an upstream remote.
Replace the example username below with your GitHub username:

```sh
git remote -v
git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/muhammad-ahad-portfolio.git
git branch -M main
git add .
git commit -m "Prepare portfolio for deployment"
git push -u origin main
```

Do not push to a remote unless it points to your own repository.

## Deploy with GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the
site when you push to `main`. In your repository settings, open **Pages** and
select **GitHub Actions** as the build and deployment source. After the
workflow succeeds, GitHub Pages displays the public website URL in the
repository's Pages settings and deployment summary.

## Assignment evidence checklist

Capture genuine screenshots in your Ubuntu environment for the submitted PDF:

- Docker version and active service status.
- Docker image build, image listing, and running container.
- Portfolio open at `http://localhost:8080`.
- Terminal Git commands and successful push to your own repository.
- Repository contents, including the Docker and workflow files.
- Successful GitHub Actions deployment and the public Pages URL.
- Portfolio sections working at the public Pages URL.
- Student name, student ID, section, and any required OS practical evidence.

Do not include credentials, tokens, or private keys in screenshots or commits.

## Project checks

```sh
npm run lint
npm test -- --watchAll=false
npm run build
```

The contact form validates the visitor's details and prepares a message in
their email application; it does not transmit or store form submissions.
# MyPortfolio_Website
# MyPortfolio_Website
# MyPortfolio_Website
