"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Filter, SortAsc, SortDesc } from "lucide-react"
import { useApp } from "@/contexts/app-context"
import { useTranslation } from "@/lib/i18n"

interface MovieFilters {
  search: string
  yearFrom: string
  yearTo: string
  sortBy: "title" | "year" | "created"
  sortOrder: "asc" | "desc"
}

interface MovieFiltersProps {
  filters: MovieFilters
  onFiltersChange: (filters: MovieFilters) => void
  onClearFilters: () => void
}

export function MovieFilters({ filters, onFiltersChange, onClearFilters }: MovieFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { settings } = useApp()
  const { t } = useTranslation(settings.language)

  const handleFilterChange = (key: keyof MovieFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const activeFiltersCount = Object.values(filters).filter(
    (value) => value && value !== "title" && value !== "asc",
  ).length

  return (
    <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Sorting
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={onClearFilters}
                className="text-slate-600 dark:text-slate-400 bg-transparent"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-slate-600 dark:text-slate-400"
            >
              {isExpanded ? "Collapse" : "Expand"}
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search" className="text-slate-700 dark:text-slate-300">
                Search
              </Label>
              <Input
                id="search"
                placeholder="Search movies..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="yearFrom" className="text-slate-700 dark:text-slate-300">
                Year From
              </Label>
              <Input
                id="yearFrom"
                type="number"
                placeholder="1900"
                value={filters.yearFrom}
                onChange={(e) => handleFilterChange("yearFrom", e.target.value)}
                className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                min="1800"
                max={new Date().getFullYear()}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="yearTo" className="text-slate-700 dark:text-slate-300">
                Year To
              </Label>
              <Input
                id="yearTo"
                type="number"
                placeholder={new Date().getFullYear().toString()}
                value={filters.yearTo}
                onChange={(e) => handleFilterChange("yearTo", e.target.value)}
                className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                min="1800"
                max={new Date().getFullYear()}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-slate-700 dark:text-slate-300">Sort By</Label>
              <div className="flex gap-2">
                <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange("sortBy", value)}>
                  <SelectTrigger className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="title">Title</SelectItem>
                    <SelectItem value="year">Year</SelectItem>
                    <SelectItem value="created">Date Added</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleFilterChange("sortOrder", filters.sortOrder === "asc" ? "desc" : "asc")}
                  className="px-3"
                >
                  {filters.sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
