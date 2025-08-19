"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useApp } from "@/contexts/app-context"
import { useTranslation } from "@/lib/i18n"
import { Settings, Sun, Moon, Globe, Grid, List } from "lucide-react"

export function SettingsPanel() {
  const { settings, updateSettings } = useApp()
  const { t } = useTranslation(settings.language)

  return (
    <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
      <CardHeader>
        <CardTitle className="text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Settings className="h-5 w-5" />
          {t("settings.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
              {settings.theme === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {t("settings.theme")}
            </Label>
            <Select
              value={settings.theme}
              onValueChange={(value: "light" | "dark") => updateSettings({ theme: value })}
            >
              <SelectTrigger className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">{t("settings.light")}</SelectItem>
                <SelectItem value="dark">{t("settings.dark")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Globe className="h-4 w-4" />
              {t("settings.language")}
            </Label>
            <Select
              value={settings.language}
              onValueChange={(value: "en" | "es" | "fr") => updateSettings({ language: value })}
            >
              <SelectTrigger className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
              {settings.viewMode === "grid" ? <Grid className="h-4 w-4" /> : <List className="h-4 w-4" />}
              {t("settings.viewMode")}
            </Label>
            <Select
              value={settings.viewMode}
              onValueChange={(value: "grid" | "list") => updateSettings({ viewMode: value })}
            >
              <SelectTrigger className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="grid">{t("settings.grid")}</SelectItem>
                <SelectItem value="list">{t("settings.list")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-700 dark:text-slate-300">{t("settings.moviesPerPage")}</Label>
            <Select
              value={settings.moviesPerPage.toString()}
              onValueChange={(value) => updateSettings({ moviesPerPage: Number.parseInt(value) })}
            >
              <SelectTrigger className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="8">8</SelectItem>
                <SelectItem value="12">12</SelectItem>
                <SelectItem value="16">16</SelectItem>
                <SelectItem value="20">20</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
