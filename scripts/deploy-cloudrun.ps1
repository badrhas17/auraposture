<#
.SYNOPSIS
  Déploie le blog indépendant AuraPosture sur Google Cloud Run.
.EXAMPLE
  .\scripts\deploy-cloudrun.ps1 -ProjectId "auraposture-blog" -Region "europe-west1" -SiteUrl "https://auraposture.fr"
#>

param(
  [Parameter(Mandatory = $true)]
  [string]$ProjectId,

  [string]$Region = "europe-west1",
  [string]$ServiceName = "auraposture-web",
  [string]$SiteUrl = "",
  [string]$GaMeasurementId = "",
  [string]$GtmId = "",
  [string]$GscVerification = "",
  [string]$AdsenseId = ""
)

$ErrorActionPreference = "Stop"

Write-Host "==> Ciblage du projet Google Cloud : $ProjectId ($Region)" -ForegroundColor Green
gcloud config set project $ProjectId

Write-Host "==> Activation des APIs Google Cloud nécessaires..." -ForegroundColor Green
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com firestore.googleapis.com

$imageTag = "gcr.io/$ProjectId/$ServiceName"

Write-Host "==> Construction de l'image Docker via Cloud Build..." -ForegroundColor Green
gcloud builds submit `
  --tag $imageTag `
  --substitutions "_NEXT_PUBLIC_SITE_URL=$SiteUrl" `
  .

$envVars = @(
  "NEXT_PUBLIC_SITE_URL=$SiteUrl",
  "NEXT_PUBLIC_GA_MEASUREMENT_ID=$GaMeasurementId",
  "NEXT_PUBLIC_GTM_ID=$GtmId",
  "NEXT_PUBLIC_GSC_VERIFICATION=$GscVerification",
  "NEXT_PUBLIC_ADSENSE_ID=$AdsenseId",
  "GEMINI_MODEL=gemini-3.5-flash-lite",
  "FIREBASE_PROJECT_ID=$ProjectId"
) -join ","

Write-Host "==> Déploiement sur Cloud Run ($ServiceName)..." -ForegroundColor Green
gcloud run deploy $ServiceName `
  --image $imageTag `
  --region $Region `
  --platform managed `
  --allow-unauthenticated `
  --memory 512Mi `
  --cpu 1 `
  --min-instances 0 `
  --max-instances 10 `
  --set-env-vars $envVars `
  --set-secrets "GEMINI_API_KEY=GEMINI_API_KEY:latest"

Write-Host "==> Déploiement terminé avec succès !" -ForegroundColor Green
