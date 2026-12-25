import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NamingAndPrefixes = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/fundamentals/namingAndPrefixes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Naming & Prefixes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NamingAndPrefixes;
