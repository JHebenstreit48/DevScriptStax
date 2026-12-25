import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ElementsAndStyles = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/basics/panels/elementsAndStyles';

  return (
    <>
      <PageLayout>
        <PageTitle title="Elements & Styles" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ElementsAndStyles;
