export const LINE = { basicId: '@090fvcae', addFriendUrl: 'https://lin.ee/stNawEI' };
export const lineMessageUrl = (text: string) =>
  `https://line.me/R/oaMessage/${encodeURIComponent(LINE.basicId)}/?${encodeURIComponent(text)}`;
