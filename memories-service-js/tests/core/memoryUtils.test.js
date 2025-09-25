const {
  createMemoryObject,
  createMemoryMappedObject,
  selectedFriends,
  selectedFriendsAndMemoryIdObject,
  memoryId,
  mapResponseDataObject,
  createAndUpdateMemoryMappedObject,
  previewTextInput,
  previewTextOutput,
  whoElseWasThere,
  selectedwhoElseWasThereAndMemoryIdObject,
  createAndUpdateMemoryMappedObject2,
  mapResponseDataObject2,
  createCollaboratorMappedObject,
  mapCollaboratorResponseObject,
  collaborators,
  collaboratorsAndMemoryIdObject,
} = require('../_TestMocks_/MemoryUtilsConstants');

jest.mock('../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const {
  createMemoryShareObject,
  mapData,
  mapResponseData,
  previewText,
  createWhoElseWasThereObject,
  createCollaboratorsObject,
  mapMemoryCollaboratorResponseData,
} = require('../../core/memoryUtils');

describe('memoryUtils functions and methods', () => {
  test('mapData() should return the create memory key mapped object', () => {
    expect(mapData(createMemoryObject)).toEqual(createMemoryMappedObject);
  });
  test('createMemoryShareObject() should return the array of objects for selectedFriends and memoryID', () => {
    expect(createMemoryShareObject(selectedFriends, memoryId)).toEqual(
      selectedFriendsAndMemoryIdObject
    );
  });
  test('mapResponseData() should return the array of objects which is response as per API key definitions', () => {
    expect(mapResponseData([createAndUpdateMemoryMappedObject])).toEqual(
      mapResponseDataObject
    );
  });
  test('previewText() should return the preview text of the memory as full sentence', () => {
    expect(previewText(previewTextInput)).toEqual(previewTextOutput);
  });

  test('createWhoElseWasThereObject() should return the array of objects for WhoElseWasThere and memoryID', () => {
    expect(createWhoElseWasThereObject(whoElseWasThere, memoryId)).toEqual(
      selectedwhoElseWasThereAndMemoryIdObject
    );
  });
  test('mapResponseData() should return the array of objects which is response as per API key definitions with empty whoelsewasthere and selectedFriends', () => {
    expect(mapResponseData([createAndUpdateMemoryMappedObject2])).toEqual(
      mapResponseDataObject2
    );
  });
  test('createCollaboratorsObject() should return the array of objects which is response as per API key definitions with  memory collaborators and users', () => {
    expect(
      mapMemoryCollaboratorResponseData([createCollaboratorMappedObject])
    ).toEqual(mapCollaboratorResponseObject);
  });
  test('createCollaboratorsObject() should return the array of objects for collaborators and memoryID', () => {
    expect(createCollaboratorsObject(collaborators, memoryId)).toEqual(
      collaboratorsAndMemoryIdObject
    );
  });
});
