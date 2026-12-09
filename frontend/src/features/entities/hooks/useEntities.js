import { useVotableList } from "../../../shared/hooks/useVotableList";
import { ENTITY_IDS } from "../data/entities";

export const useEntities = () => useVotableList("entities", ENTITY_IDS);
