export interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

export const players: Player [] = [
    {id: 1, name: "ShadowStrike", wins: 25, losses: 5, totalScore: 28500},
    {id: 2, name: "NoobMaster", wins: 3, losses: 12, totalScore: 4200},
    {id: 3, name: "ProGamer99", wins: 0, losses: 0, totalScore: 0}
]

export function addNewPlayer(name: string): string {
    const lastId = players[players.length -1];
    const newId = lastId ? lastId.id +1: 1;

    const newPlayer: Player = {
        id: newId,
        name: name,
        wins: 0,
        losses: 0,
        totalScore: 0
    }
    players.push(newPlayer)
    const confirmation = 'Player "${name}" created with ID ${newId}.'

    return confirmation
}

export function getAllPlayers(): Player[] {
    return players;
}

export function getPlayerById(id: number): Player | undefined {
    return players.find(p=> p.id == id)
}

export function calculateRating(player: Player): number {
    const totalGames = player.wins + player.losses

    if (totalGames == 0)
        return 0;
    const playerRating = (
        (player.wins / totalGames) * 100 + player.totalScore / totalGames
    )
    return Number(playerRating.toFixed(2))
}
