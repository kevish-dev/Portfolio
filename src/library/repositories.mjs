// Apply the same visibility rule to GitHub names, owner/repo pairs and pull request URLs.
export const excludedRepo = /(?:^|\/)token[-_ ]?headroom(?:\/|$)/i

export function displayedRepositories(repositories, order) {
  const ranks = new Map(order.map((name, position) => [name.toLowerCase(), position]))
  const rank = repo => ranks.get(repo.name.toLowerCase()) ?? order.length
  return repositories.filter(repo => !excludedRepo.test(repo.name))
    .sort((a, b) => rank(a) - rank(b))
}
