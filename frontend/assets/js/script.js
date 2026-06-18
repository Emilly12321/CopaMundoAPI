const { createApp, ref, computed, onMounted } = Vue;
createApp({
    setup() {
        const API = 'http://localhost:3000/api';
        const allMatches = ref([]), teams = ref([]), stadiums = ref([]), loading = ref(true), error = ref('');
        const tab = ref('all'), typeFilter = ref('all'), selectedGroup = ref('A'), selectedTeam = ref(''), selectedStadium = ref('');
        const tabs = [{ id: 'all', label: 'Todos os jogos' }, { id: 'group', label: 'Por grupo' }, { id: 'team', label: 'Por seleção' }, { id: 'stadium', label: 'Por estádio' }];
        const letterGroups = 'ABCDEFGHIJKL'.split('');
        onMounted(async () => {
            try {
                const [matchesRes, teamsRes, stadiumsRes] = await Promise.all([fetch(`${API}/matches`), fetch(`${API}/teams`), fetch(`${API}/stadiums`)]);
                if (!matchesRes.ok || !teamsRes.ok || !stadiumsRes.ok) throw new Error();
                [allMatches.value, teams.value, stadiums.value] = await Promise.all([matchesRes.json(), teamsRes.json(), stadiumsRes.json()]);
                selectedTeam.value = teams.value[0]?.name || ''; selectedStadium.value = stadiums.value[0]?.name || '';
            } catch (e) { error.value = 'Não foi possível carregar a API.' } finally { loading.value = false }
        });
        const visibleMatches = computed(() => allMatches.value.filter(match => {
            if (tab.value === 'group') return match.group === selectedGroup.value;
            if (tab.value === 'team') return match.home === selectedTeam.value || match.away === selectedTeam.value;
            if (tab.value === 'stadium') return match.stadium === selectedStadium.value;
            if (typeFilter.value === 'group') return match.type === 'group';
            if (typeFilter.value === 'knockout') return match.type !== 'group';
            return true;
        }));
        const phaseName = (match) => match.type === 'group' ? `Grupo ${match.group}` : String(match.group || match.type).toUpperCase();
        return { allMatches, teams, stadiums, loading, error, tab, typeFilter, selectedGroup, selectedTeam, selectedStadium, tabs, letterGroups, visibleMatches, phaseName };
    }
}).mount('#app');