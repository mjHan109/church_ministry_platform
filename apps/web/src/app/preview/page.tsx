import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { t } from "@/lib/i18n/messages";

export default function PreviewPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-lg items-center p-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{t("ko", "preview.title")}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {t("ko", "preview.description")}
          <p className="mt-4">
            Claude Design 번들은{" "}
            <code className="rounded bg-muted px-1">src/components/design-intake/</code>
            와{" "}
            <code className="rounded bg-muted px-1">src/app/preview/</code>
            에 먼저 배치한 뒤 통합합니다.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
