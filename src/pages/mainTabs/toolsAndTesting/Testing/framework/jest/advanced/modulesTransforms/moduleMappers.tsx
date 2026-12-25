import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ModuleMappers = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/advanced/modulesTransforms/moduleMappers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Module Mappers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ModuleMappers;
