import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TypesConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/basics/typescript/typesConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="Types & Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TypesConfig;
