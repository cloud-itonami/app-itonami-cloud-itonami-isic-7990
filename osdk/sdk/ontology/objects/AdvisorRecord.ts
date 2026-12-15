import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReservationProposal } from './ReservationProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AdvisorRecord {
  export type PropertyKeys =
    | 'activeProposals'
    | 'advisorId'
    | 'advisorName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'registeredAt'
    | 'trustScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposals: ReservationProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveProposals'
     */
    readonly activeProposals: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdvisorName'
     */
    readonly advisorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrustScore'
     */
    readonly trustScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdvisorRecord, AdvisorRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorRecord.Props = keyof AdvisorRecord.Props,
  > = $Osdk.Instance<AdvisorRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorRecord.Props = keyof AdvisorRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvisorRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvisorRecord';
  primaryKeyApiName: 'advisorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvisorRecord.ObjectSet;
    props: AdvisorRecord.Props;
    linksType: AdvisorRecord.Links;
    strictProps: AdvisorRecord.StrictProps;
    requiredProps: 'advisorId';
    apiName: 'AdvisorRecord';
    description: 'An advisory actor that proposes reservation coordination tasks and earns trust through structured oversight.';
    displayName: 'Advisor Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      proposals: $ObjectMetadata.Link<ReservationProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveProposals'
       */
      activeProposals: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisorName'
       */
      advisorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrustScore'
       */
      trustScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AdvisorRecord';
    status: 'ACTIVE';
    titleProperty: 'advisorId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvisorRecord = {
  type: 'object',
  apiName: 'AdvisorRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvisorRecord',
  },
} satisfies AdvisorRecord & { internalDoNotUseMetadata: { rid: string } } as AdvisorRecord;
