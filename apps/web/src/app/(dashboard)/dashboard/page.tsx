import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { t } from "@/lib/i18n/messages";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {t("ko", "dashboard.title")}
        </h1>
        <p className="text-muted-foreground">{t("ko", "dashboard.welcome")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">이번 주 예배</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">6월 8일</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">목장 출석</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">12 / 15</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">새가족 follow-up</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">3건</CardContent>
        </Card>
      </div>
    </div>
  );
}
