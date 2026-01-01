import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MethodologyPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Methodology</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Data Sources & Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Placeholder explaining how data is collected and analyzed...</p>
                </CardContent>
            </Card>
        </div>
    )
}
