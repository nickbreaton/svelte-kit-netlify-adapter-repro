import { query } from "$app/server";

export const getRemoteData = query(function () {
  return "hello from server";
});
