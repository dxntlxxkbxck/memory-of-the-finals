export function createPlayer(nickname) {
    if (typeof nickname !== 'string') {
        throw new Error ('Ник должен быть строкой');
    }

    const trimmedNickname = nickname.trim();

    if (trimmedNickname.length === 0 || trimmedNickname.length > 64) {
        throw new Error('Введите ник до 64 символов');
    }

    // шаблон для ocr
    return {
        id: crypto.randomUUID(),
        nickname: trimmedNickname,
        embarkId: null,
        clanTag: null,
        teamId: null,
        source: 'manual',
        stats: {
            eliminations: null,
            assists: null,
            deaths: null,
            revives: null,
            objectiveItems: null,
            combatScore: null,
            supportScore: null,
            objectiveScore: null,
        },
    };
}