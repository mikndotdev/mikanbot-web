import { useState } from "react";
import { ApiErrorNotice } from "@/components/ApiErrorNotice";
import { Spinner } from "@/components/Spinner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ApiError, useApi, useApiFetch } from "@/lib/api";
import type { UserConfig } from "@/lib/types";

const CONFIG_PATH = "/v1/users/me/config";

export function Settings() {
  const apiFetch = useApiFetch();
  const { data, error, mutate } = useApi<UserConfig>(CONFIG_PATH);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<ApiError | null>(null);

  const update = async (patch: Partial<UserConfig>) => {
    setSaving(true);
    setSaveError(null);
    try {
      await mutate(
        apiFetch<UserConfig>(CONFIG_PATH, { method: "PATCH", body: JSON.stringify(patch) }),
        { revalidate: false },
      );
    } catch (error) {
      setSaveError(error instanceof ApiError ? error : new ApiError(0, "network_error"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-bold">Settings</h1>
      {error ? (
        <ApiErrorNotice error={error} />
      ) : !data ? (
        <Spinner />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Dencha</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="trip-public" className="flex flex-col gap-1">
                <span className="font-medium">Public ride history</span>
                <span className="text-sm opacity-80">
                  Let other people see your current train, rides and stats.
                </span>
              </label>
              <Switch
                id="trip-public"
                checked={data.tripPublic}
                disabled={saving}
                onCheckedChange={(tripPublic) => void update({ tripPublic })}
              />
            </div>
            {saveError && <ApiErrorNotice error={saveError} />}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
