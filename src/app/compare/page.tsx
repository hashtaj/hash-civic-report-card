import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ComparePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Compare</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Comparison Tools</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Placeholder for comparison tools and charts...</p>
                </CardContent>
            </Card>
        </div>
    )
}
