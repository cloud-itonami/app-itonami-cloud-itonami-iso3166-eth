import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCultureFactsSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutable: {
      displayName: 'Immutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCatalogVersion: {
      displayName: 'SourceCatalogVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Regenerates an immutable snapshot from the culture facts catalog source of truth, never hand-edited.
   */
  export interface Params {
    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly sourceCatalogVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Regenerates an immutable snapshot from the culture facts catalog source of truth, never hand-edited.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCultureFactsSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCultureFactsSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Regenerates an immutable snapshot from the culture facts catalog source of truth, never hand-edited.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [immutable]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} sourceCatalogVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCultureFactsSnapshot extends ActionDefinition<generateCultureFactsSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCultureFactsSnapshot';
    description: 'Regenerates an immutable snapshot from the culture facts catalog source of truth, never hand-edited.';
    displayName: 'Generate Culture Facts Snapshot';
    modifiedEntities: {
      CultureFactsSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCultureFactsSnapshot.ParamsDefinition;
    rid: 'ri.action.generate-culture-facts-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-culture-facts-snapshot';

    signatures: generateCultureFactsSnapshot.Signatures;
  };
  apiName: 'generateCultureFactsSnapshot';
  type: 'action';
  unsanitizedApiName: 'generate-culture-facts-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCultureFactsSnapshot: generateCultureFactsSnapshot = {
  apiName: 'generateCultureFactsSnapshot',
  type: 'action',
  unsanitizedApiName: 'generate-culture-facts-snapshot',
  osdkMetadata: $osdkMetadata,
};
