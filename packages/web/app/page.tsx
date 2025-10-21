"use client"

import { useEffect, useState } from "react"
import { getScrapeResults } from "@/lib/api"
import type { ScrapeResultsDisplay } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { TrendingDown, TrendingUp, Clock } from "lucide-react"

export default function DashboardPage() {
  const [results, setResults] = useState<ScrapeResultsDisplay[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getScrapeResults()
      .then(setResults)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-2 h-4 w-96" />
        </div>
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Price Intelligence Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Monitor product prices across retailers in real-time</p>
      </div>

      <div className="grid gap-4">
        {results.map((result) => {
          const prices = result.rows.filter((r) => r.priceNumeric !== null).map((r) => r.priceNumeric as number)
          const minPrice = prices.length > 0 ? Math.min(...prices) : null
          const maxPrice = prices.length > 0 ? Math.max(...prices) : null

          return (
            <Card key={result.modelId}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{result.model}</CardTitle>
                    <CardDescription className="mt-1">{result.company}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {result.latestRunAt ? new Date(result.latestRunAt).toLocaleString() : "No data yet"}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {result.hasResults ? (
                  <>
                    <div className="mb-4 flex gap-4">
                      {minPrice !== null && (
                        <div className="flex items-center gap-2">
                          <TrendingDown className="h-4 w-4 text-chart-2" />
                          <span className="text-sm text-muted-foreground">Lowest:</span>
                          <span className="font-mono text-lg font-semibold text-chart-2">${minPrice.toFixed(2)}</span>
                        </div>
                      )}
                      {maxPrice !== null && (
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-chart-5" />
                          <span className="text-sm text-muted-foreground">Highest:</span>
                          <span className="font-mono text-lg font-semibold text-chart-5">${maxPrice.toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Retailer</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Currency</TableHead>
                          <TableHead>Observed</TableHead>
                          <TableHead>Note</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {result.rows.map((row, idx) => (
                          <TableRow key={idx}>
                            <TableCell className="font-medium">{row.retailer}</TableCell>
                            <TableCell>
                              {row.priceNumeric !== null ? (
                                <span className="font-mono text-base">${row.priceNumeric.toFixed(2)}</span>
                              ) : (
                                <Badge variant="secondary">{row.priceText || "N/A"}</Badge>
                              )}
                            </TableCell>
                            <TableCell className="font-mono text-sm">{row.currency || "-"}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {row.observedAt ? new Date(row.observedAt).toLocaleString() : "-"}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">{row.note || "-"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </>
                ) : (
                  <div className="py-8 text-center text-muted-foreground">No price data available yet</div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {results.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No models configured yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
