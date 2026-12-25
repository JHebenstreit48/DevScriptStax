import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TsNodeConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/typescript/tsNodeConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="ts-node & Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TsNodeConfig;
