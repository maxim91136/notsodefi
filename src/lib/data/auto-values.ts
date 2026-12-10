/** Reads data/auto-values.json (see auto-pick.ts for the rules). */
import file from '../../../data/auto-values.json';
import { pickAuto, type AutoFile } from './auto-pick';

export function autoValues(projectId: string, now?: Date) {
  return pickAuto(file as AutoFile, projectId, now);
}
